-- Run once with a database administrator. Runtime identity needs table DML only.
IF OBJECT_ID(N'dbo.PowerDeskState',N'U') IS NULL
CREATE TABLE dbo.PowerDeskState (Id tinyint NOT NULL PRIMARY KEY CHECK (Id=1), StateJson nvarchar(max) NOT NULL CHECK (ISJSON(StateJson)=1), Version int NOT NULL CHECK(Version>=0), UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME());
IF OBJECT_ID(N'dbo.PowerDeskAudit',N'U') IS NULL
CREATE TABLE dbo.PowerDeskAudit (Id bigint IDENTITY PRIMARY KEY, OccurredAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(), ActorAccountId nvarchar(128) NOT NULL, Action nvarchar(64) NOT NULL, StateVersion int NOT NULL, Detail nvarchar(4000) NOT NULL);
IF OBJECT_ID(N'dbo.PowerDeskMedia',N'U') IS NULL
CREATE TABLE dbo.PowerDeskMedia (Id nvarchar(128) NOT NULL PRIMARY KEY, OwnerAccountId nvarchar(128) NOT NULL, PersonId nvarchar(128) NOT NULL, SlotId nvarchar(128) NOT NULL, MimeType varchar(32) NOT NULL CHECK(MimeType IN ('image/jpeg','image/png','image/webp')), Bytes varbinary(max) NOT NULL CHECK(DATALENGTH(Bytes)<=5242880), UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME());
-- First API request initializes clean state transactionally, no sample or holiday inserts.
