-- ADMIN ONLY: run alongside schema.sql. Never execute DDL from the runtime API.
-- This file deliberately contains no staff dataset or sample person inserts.
IF OBJECT_ID(N'dbo.DirectoryUsers',N'U') IS NULL
BEGIN
 CREATE TABLE dbo.DirectoryUsers (
  ID int IDENTITY(1,1) NOT NULL CONSTRAINT PK_DirectoryUsers PRIMARY KEY,
  Email nvarchar(320) COLLATE Latin1_General_100_CI_AS NOT NULL CONSTRAINT UQ_DirectoryUsers_Email UNIQUE,
  Name nvarchar(150) NOT NULL,
  NameEn nvarchar(150) NOT NULL,
  Department nvarchar(256) NOT NULL,
  JobTitle nvarchar(256) NOT NULL,
  BuildKey nvarchar(64) COLLATE Latin1_General_100_BIN2 NOT NULL,
  CONSTRAINT CK_DirectoryUsers_Name CHECK (LEN(Name)>0),
  CONSTRAINT CK_DirectoryUsers_BuildKey CHECK (LEN(BuildKey)>0)
 );
 CREATE INDEX IX_DirectoryUsers_Build_Name_Email ON dbo.DirectoryUsers(BuildKey,Name,Email) INCLUDE(NameEn,Department,JobTitle);
END;
IF OBJECT_ID(N'dbo.DirectoryMeta',N'U') IS NULL
BEGIN
 CREATE TABLE dbo.DirectoryMeta (
  Id tinyint NOT NULL CONSTRAINT PK_DirectoryMeta PRIMARY KEY CONSTRAINT CK_DirectoryMeta_Singleton CHECK (Id=1),
  BuildKey nvarchar(64) COLLATE Latin1_General_100_BIN2 NOT NULL,
  SourceName nvarchar(256) NOT NULL,
  SourceDate date NOT NULL,
  ImportedAt datetime2 NOT NULL CONSTRAINT DF_DirectoryMeta_ImportedAt DEFAULT SYSUTCDATETIME(),
  [RowCount] int NOT NULL CONSTRAINT CK_DirectoryMeta_RowCount CHECK ([RowCount]>=0),
  CONSTRAINT CK_DirectoryMeta_BuildKey CHECK (LEN(BuildKey)>0),
  CONSTRAINT CK_DirectoryMeta_SourceName CHECK (LEN(SourceName)>0)
 );
END;
-- PRIVATE IMPORT CONTRACT (SQL admin; NOT the application identity):
-- Source: actual Hanwha Power SharePoint people-search snapshot, 2026-12-08,
-- exactly 1,093 records, keys {n,en,d,e,t}; not live Entra / not a company roster.
-- Map n->Name, en->NameEn, d->Department, e->Email, t->JobTitle.
-- Use empty strings for missing en/d/t; never invent Entra IDs or company fields.
-- Validate nonblank names (<=150), nameEn<=150, department/jobTitle<=256,
-- unique case-insensitive corporate @hanwha.com emails (<=320), no control chars.
-- Do not truncate/drop/guess invalid records. Abort import and reconcile source.
-- Generate one nonempty BuildKey <=64 (e.g. SHA-256 of privately normalized source).
-- Use parameterized bulk/INSERT operations from the private source, not SQL literals.
-- Initial import: one SERIALIZABLE transaction, insert 1,093 rows and singleton meta.
-- Lock/update DirectoryMeta FIRST before touching users, matching API state->meta->users
-- lock order. If importer also needs state, lock PowerDeskState before DirectoryMeta.
-- Subsequent refresh: preserve existing ID by case-insensitive Email, update records
-- to the new BuildKey, insert new emails; do not reseed/reuse IDs. Removed rows may
-- retain an old BuildKey and cannot be searched/registered as current-build users.
-- Before committing, verify COUNT(*) WHERE BuildKey=@build = 1093 and set RowCount
-- to that same count, SourceName explicitly identifies a SharePoint SNAPSHOT,
-- SourceDate='2026-12-08', ImportedAt=SYSUTCDATETIME(), BuildKey=@build.
-- Commit rows + metadata together. Roll back on any validation/count failure.
-- Runtime: GRANT SELECT ON dbo.DirectoryUsers and dbo.DirectoryMeta only.
-- Keep pre-existing PowerDeskState/Audit/Media DML grants unchanged.
-- Do NOT grant runtime db_datawriter/db_ddladmin/db_owner or directory INSERT,
-- UPDATE, DELETE. Do not commit/upload the source or import payload to GitHub.
