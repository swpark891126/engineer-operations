/* Optional Power Desk Microsoft 365 directory connector. No app authorization.
 * Self-hosted Microsoft MSAL Browser 5.31.1; public provenance in m365-config.json.
 * Call await PowerDeskM365.ready() before enabling a sign-in button.
 * Only call signIn() or signInSelf() directly from a user click, including mobile.
 * Self APIs request only User.Read and verify /me; they never query all users.
 * searchUsers and getSignedInUser never open a popup or select a cached account.
 * HTTPS (localhost for development) and an Entra SPA registration are required.
 * Register the exact absolute ./auth.html URL as a SPA redirect URI.
 * IDs are public identifiers, never secrets. Only MSAL owns its token cache.
 */
(function (global) {
  'use strict';
  var script = global.document.currentScript;
  var base = new URL('./', script && script.src ? script.src : global.document.baseURI);
  var overrideKey = 'PowerDeskM365.publicConfig.v1';
  var aliases = ['한화파워', 'Hanwha Power', 'Hanwha Power Co., Ltd.', '한화파워시스템', 'Hanwha Power Systems'];
  var guid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var requiredScopes = ['User.Read', 'User.Read.All'];
  var config = { tenantId: '', clientId: '', companyNames: aliases.slice(), scopes: requiredScopes.slice(), redirectUri: './auth.html' };
  var pca = null, initialized = false, initPromise = null, initializing = false, signingIn = false, signedInAccount = null;
  var sdkPromise = null;

  function fail(code, message) { var error = new Error(message); error.code = code; return error; }
  function clean(value) { return typeof value === 'string' ? value.trim() : ''; }
  function companyKey(value) { return clean(value).normalize('NFKC').toLowerCase(); }
  function scopeKey(value) { return clean(value).replace(/^https:\/\/graph\.microsoft\.com\//i, '').toLowerCase(); }
  function getConfig() { return { tenantId: config.tenantId, clientId: config.clientId, companyNames: config.companyNames.slice(), scopes: config.scopes.slice(), redirectUri: config.redirectUri, redirectUriAbsolute: new URL(config.redirectUri, base).href, domain: 'hanwha.com', cacheLocation: 'sessionStorage', prototypeOnly: true }; }
  function validateIds(tenantId, clientId) {
    var tenant = clean(tenantId), client = clean(clientId);
    if (!tenant && !client) return { tenantId: '', clientId: '' };
    if (!guid.test(tenant) || !guid.test(client) || /^0{8}-0{4}-0{4}-0{4}-0{12}$/.test(tenant) || /^0{8}-0{4}-0{4}-0{4}-0{12}$/.test(client)) {
      throw fail('INVALID_CONFIG', 'tenantId and clientId must both be valid, nonzero public GUIDs, or both blank to disable the connector. Never enter a secret.');
    }
    return { tenantId: tenant.toLowerCase(), clientId: client.toLowerCase() };
  }
  function validateCompanies(values) {
    if (!Array.isArray(values) || values.length < 1 || values.length > aliases.length) throw fail('INVALID_COMPANIES', 'companyNames must be a nonempty subset of the documented Hanwha Power aliases.');
    var allowed = aliases.map(companyKey), result = [];
    values.forEach(function (value) {
      var key = companyKey(value), index = allowed.indexOf(key);
      if (index < 0) throw fail('INVALID_COMPANIES', 'Only the documented Hanwha Power company aliases are allowed.');
      if (result.indexOf(aliases[index]) < 0) result.push(aliases[index]);
    });
    return result;
  }
  function applyPublicConfig(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw fail('INVALID_CONFIG', 'Public Microsoft 365 configuration must be an object.');
    var ids = validateIds(value.tenantId, value.clientId);
    config.tenantId = ids.tenantId; config.clientId = ids.clientId;
    config.companyNames = validateCompanies(value.companyNames === undefined ? aliases : value.companyNames);
    // Scope absence is not repaired with an unfiltered/basic-directory fallback.
    config.scopes = Array.isArray(value.scopes) ? value.scopes.filter(function (s) { return typeof s === 'string' && ['user.read', 'user.read.all'].indexOf(scopeKey(s)) >= 0; }) : [];
    if (value.redirectUri !== undefined && value.redirectUri !== './auth.html') throw fail('INVALID_REDIRECT', 'This connector uses the same-origin ./auth.html SPA callback only.');
  }
  function isConfigured() { return guid.test(config.tenantId) && guid.test(config.clientId); }
  function requirePermissions() {
    var requested = config.scopes.map(scopeKey);
    if (requested.indexOf('user.read.all') < 0 || requested.indexOf('user.read') < 0) {
      throw fail('DIRECTORY_PERMISSION_REQUIRED', 'Configure delegated Microsoft Graph User.Read and User.Read.All. User.Read.All is needed for companyName and department; tenant administrator consent may be required. No basic or unfiltered fallback is available.');
    }
  }
  function loadSdk() {
    if (sdkPromise) return sdkPromise;
    sdkPromise = new Promise(function (resolve, reject) {
      if (global.msal && global.msal.PublicClientApplication) {
        if (global.msal.version !== '5.31.1') return reject(fail('SDK_VERSION', 'Load the bundled Microsoft MSAL Browser 5.31.1 only.'));
        return resolve();
      }
      var element = global.document.createElement('script');
      element.src = new URL('./msal-browser.min.js', base).href;
      element.async = true;
      element.onload = function () {
        if (!global.msal || !global.msal.PublicClientApplication || global.msal.version !== '5.31.1') return reject(fail('SDK_UNAVAILABLE', 'The bundled Microsoft MSAL Browser 5.31.1 could not be loaded.'));
        resolve();
      };
      element.onerror = function () { reject(fail('SDK_UNAVAILABLE', 'Cannot load the self-hosted msal-browser.min.js.')); };
      global.document.head.appendChild(element);
    });
    sdkPromise.catch(function () { sdkPromise = null; });
    return sdkPromise;
  }
  function ready() {
    if (initPromise) return initPromise;
    initializing = true;
    initPromise = (async function () {
      var response = await global.fetch(new URL('./m365-config.json', base).href, { credentials: 'same-origin', cache: 'no-store' });
      if (!response.ok) throw fail('CONFIG_UNAVAILABLE', 'Cannot load m365-config.json. Serve the app over HTTPS or localhost, not file://.');
      applyPublicConfig(await response.json());
      var raw;
      try { raw = global.localStorage.getItem(overrideKey); }
      catch (_) { throw fail('LOCAL_STORAGE_UNAVAILABLE', 'Local public configuration storage is unavailable.'); }
      if (raw) {
        var saved;
        try { saved = JSON.parse(raw); } catch (_) { throw fail('INVALID_OVERRIDE', 'The saved public Microsoft 365 configuration is invalid.'); }
        var ids = validateIds(saved.tenantId, saved.clientId);
        config.tenantId = ids.tenantId; config.clientId = ids.clientId;
        config.companyNames = validateCompanies(saved.companyNames);
      }
      await loadSdk();
      if (!isConfigured()) { initialized = false; return false; }
      // User.Read-only self-profile initialization does not require directory consent.
      // Directory permission checks remain in signIn/searchUsers.
      if (!global.isSecureContext || !/^https?:$/.test(base.protocol)) throw fail('SECURE_HOST_REQUIRED', 'Use HTTPS, or a secure localhost development origin, for Microsoft sign-in.');
      pca = new global.msal.PublicClientApplication({
        auth: { clientId: config.clientId, authority: 'https://login.microsoftonline.com/' + config.tenantId, redirectUri: new URL('./auth.html', base).href },
        cache: { cacheLocation: 'sessionStorage' },
        system: { loggerOptions: { piiLoggingEnabled: false, loggerCallback: function () {} } }
      });
      await pca.initialize();
      initialized = true;
      // No login, silent SSO, account auto-selection or consent is performed here.
      return true;
    })();
    initPromise = initPromise.then(function (value) { initializing = false; return value; }, function (error) { initializing = false; initialized = false; pca = null; initPromise = null; throw error; });
    return initPromise;
  }
  function configure(value) {
    if (initializing || signingIn) throw fail('CONFIG_BUSY', 'Wait for initialization or sign-in to finish before changing public settings.');
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw fail('INVALID_CONFIG', 'Provide public tenantId, clientId and optional companyNames.');
    var ids = validateIds(value.tenantId, value.clientId);
    var names = validateCompanies(value.companyNames === undefined ? aliases : value.companyNames);
    // Whitelist only public values. Unknown properties, including tokens/secrets, are never persisted.
    try { global.localStorage.setItem(overrideKey, JSON.stringify({ tenantId: ids.tenantId, clientId: ids.clientId, companyNames: names })); }
    catch (_) { throw fail('LOCAL_STORAGE_UNAVAILABLE', 'Cannot save the public configuration override.'); }
    config.tenantId = ids.tenantId; config.clientId = ids.clientId; config.companyNames = names;
    pca = null; initialized = false; initPromise = null; signedInAccount = null;
    return getConfig();
  }
  function assertTenant(result) {
    var account = result && result.account;
    var tenants = [account && account.tenantId, result && result.tenantId, result && result.idTokenClaims && result.idTokenClaims.tid];
    if (!account || !clean(account.tenantId) || tenants.some(function (tenant) { return tenant && clean(tenant).toLowerCase() !== config.tenantId; })) {
      signedInAccount = null;
      if (pca) pca.setActiveAccount(null);
      throw fail('TENANT_MISMATCH', 'Microsoft returned an account outside the configured organization tenant.');
    }
    return account;
  }
  function assertGranted(result) {
    if (!result || !Array.isArray(result.scopes) || result.scopes.map(scopeKey).indexOf('user.read.all') < 0) {
      throw fail('DIRECTORY_CONSENT_REQUIRED', 'Delegated User.Read.All was not granted. Ask your tenant administrator to configure and consent to User.Read.All, then explicitly sign in again. No unfiltered fallback is available.');
    }
  }
  function authError(error) {
    if (error && error.code) return error;
    var code = error && error.errorCode;
    if (['consent_required', 'interaction_required', 'login_required'].indexOf(code) >= 0) return fail('SIGN_IN_REQUIRED', 'Microsoft requires sign-in or administrator consent. Use the explicit sign-in button; directory search will not open a popup.');
    if (code === 'user_cancelled') return fail('SIGN_IN_CANCELLED', 'Microsoft sign-in was cancelled.');
    if (code === 'popup_window_error' || code === 'empty_window_error') return fail('POPUP_BLOCKED', 'Allow the Microsoft sign-in popup and click the sign-in button again.');
    return fail('MICROSOFT_AUTH_FAILED', 'Microsoft authentication failed. Check the public tenant/client IDs, exact SPA redirect URI and delegated administrator consent.');
  }
  function signIn() {
    // Deliberately no await ready() here: popup must use the already-initialized PCA in the click handler.
    if (!isConfigured()) return Promise.reject(fail('NOT_CONFIGURED', 'Microsoft 365 is not connected. Configure your own public tenantId and clientId first.'));
    if (!initialized || !pca) return Promise.reject(fail('NOT_READY', 'Await PowerDeskM365.ready() before enabling the sign-in button.'));
    try { requirePermissions(); } catch (error) { return Promise.reject(error); }
    if (global.navigator.userActivation && !global.navigator.userActivation.isActive) return Promise.reject(fail('USER_ACTION_REQUIRED', 'Call signIn() directly from an explicit user click.'));
    if (signingIn) return Promise.reject(fail('SIGN_IN_BUSY', 'A Microsoft sign-in popup is already in progress.'));
    signingIn = true; signedInAccount = null;
    var promise;
    try { promise = pca.loginPopup({ scopes: config.scopes.slice(), redirectUri: new URL('./auth.html', base).href, prompt: 'select_account' }); }
    catch (error) { signingIn = false; return Promise.reject(authError(error)); }
    return Promise.resolve(promise).then(function (result) {
      var account = assertTenant(result); assertGranted(result);
      signedInAccount = account; pca.setActiveAccount(account);
      // AuthenticationResult and tokens are never returned to Power Desk.
      return { name: clean(account.name), username: clean(account.username), tenantId: config.tenantId };
    }).catch(function (error) { signedInAccount = null; throw authError(error); }).finally(function () { signingIn = false; });
  }
  function inDomain(value) { return /^[^\s@]+@hanwha\.com$/i.test(clean(value)) && !/#ext#/i.test(value); }
  function isEligible(user) {
    if (!user || typeof user !== 'object' || user.accountEnabled !== true || clean(user.userType).toLowerCase() !== 'member') return false;
    var company = companyKey(user.companyName);
    if (!company || config.companyNames.map(companyKey).indexOf(company) < 0) return false;
    return inDomain(user.mail) || inDomain(user.userPrincipalName);
  }
  function odata(value) { return "'" + value.replace(/'/g, "''") + "'"; }
  function normalize(user) {
    return { id: clean(user.id), displayName: clean(user.displayName), userPrincipalName: clean(user.userPrincipalName), mail: clean(user.mail), companyName: clean(user.companyName), department: clean(user.department), jobTitle: clean(user.jobTitle), accountEnabled: user.accountEnabled === true, userType: clean(user.userType) };
  }
  var selfSelect = 'id,displayName,userPrincipalName,mail,companyName,department,jobTitle,accountEnabled,userType';
  function assertSelfGranted(result) {
    if (!result || !Array.isArray(result.scopes) || result.scopes.map(scopeKey).indexOf('user.read') < 0) {
      throw fail('SELF_PERMISSION_REQUIRED', 'Microsoft did not grant delegated User.Read for your own profile. Use the explicit self sign-in button.');
    }
  }
  function sameAccount(left, right) {
    if (!left || !right) return false;
    if (clean(left.tenantId).toLowerCase() !== clean(right.tenantId).toLowerCase()) return false;
    if (left.homeAccountId && right.homeAccountId) return left.homeAccountId === right.homeAccountId;
    if (left.localAccountId && right.localAccountId) return left.localAccountId === right.localAccountId;
    return !!clean(left.username) && clean(left.username).toLowerCase() === clean(right.username).toLowerCase();
  }
  async function readSelfProfile(result, activePca, tenantAtStart, expectedAccount) {
    if (activePca !== pca || tenantAtStart !== config.tenantId) throw fail('CONFIG_CHANGED', 'Microsoft settings changed during self-profile verification. Sign in again.');
    var account = assertTenant(result);
    assertSelfGranted(result);
    if (expectedAccount && !sameAccount(account, expectedAccount)) throw fail('SELF_ACCOUNT_MISMATCH', 'Microsoft returned a different account from the selected active session.');
    if (!result.accessToken) throw fail('TOKEN_UNAVAILABLE', 'Microsoft did not provide a User.Read token for your own profile.');
    var url = new URL('https://graph.microsoft.com/v1.0/me');
    url.searchParams.set('$select', selfSelect);
    var response;
    try {
      response = await global.fetch(url.href, { headers: { Authorization: 'Bearer ' + result.accessToken, Accept: 'application/json' }, credentials: 'omit', cache: 'no-store', redirect: 'error' });
    } catch (_) { throw fail('SELF_PROFILE_UNAVAILABLE', 'Your Microsoft profile could not be verified. No directory query or broader permission request was attempted.'); }
    if (activePca !== pca || tenantAtStart !== config.tenantId) throw fail('CONFIG_CHANGED', 'Microsoft settings changed during self-profile verification. Sign in again.');
    if (expectedAccount && !sameAccount(activePca.getActiveAccount(), expectedAccount)) throw fail('SELF_ACCOUNT_MISMATCH', 'The active Microsoft account changed during self-profile verification.');
    if (!response.ok) {
      if (response.status === 401) throw fail('SIGN_IN_REQUIRED', 'Microsoft rejected your own-profile session. Use the explicit self sign-in button again.');
      if (response.status === 403) throw fail('SELF_PROFILE_UNAVAILABLE', 'Microsoft denied access to your own profile with User.Read. Your profile cannot be verified; contact your tenant administrator.');
      if (response.status === 429) throw fail('GRAPH_THROTTLED', 'Microsoft Graph rate-limited your profile lookup. Try again later.');
      throw fail('SELF_PROFILE_UNAVAILABLE', 'Microsoft did not return your own profile (HTTP ' + response.status + '). No directory fallback was attempted.');
    }
    var raw;
    try { raw = await response.json(); }
    catch (_) { throw fail('SELF_PROFILE_UNAVAILABLE', 'Microsoft returned an unreadable own-profile response.'); }
    if (activePca !== pca || tenantAtStart !== config.tenantId) throw fail('CONFIG_CHANGED', 'Microsoft settings changed during self-profile verification. Sign in again.');
    if (expectedAccount && !sameAccount(activePca.getActiveAccount(), expectedAccount)) throw fail('SELF_ACCOUNT_MISMATCH', 'The active Microsoft account changed during self-profile verification.');
    if (!raw || typeof raw !== 'object' || Array.isArray(raw) || !clean(raw.id) || !clean(raw.displayName) || !clean(raw.companyName) || typeof raw.accountEnabled !== 'boolean' || !clean(raw.userType) || (!clean(raw.mail) && !clean(raw.userPrincipalName))) {
      throw fail('SELF_FIELDS_UNAVAILABLE', 'Microsoft did not return the fields needed to verify your own Hanwha Power profile (identity, companyName, accountEnabled and userType). User.Read may be insufficient under your tenant policy. No broader scope or directory query will be used automatically.');
    }
    if (clean(account.localAccountId) && clean(raw.id).toLowerCase() !== clean(account.localAccountId).toLowerCase()) throw fail('SELF_ACCOUNT_MISMATCH', 'The Microsoft /me identity does not match the signed-in account.');
    var profile = normalize(raw);
    if (!isEligible(profile)) throw fail('SELF_NOT_ELIGIBLE', 'Your own Microsoft profile must be an enabled Member of a configured Hanwha Power company with a hanwha.com address. Missing, guest, disabled or outside-company/domain profiles are rejected.');
    return profile;
  }
  function signInSelf() {
    // Open the popup synchronously in the user gesture, before any await.
    // This preserves mobile popup activation; no initialization or redirect fallback here.
    if (!isConfigured()) return Promise.reject(fail('NOT_CONFIGURED', 'Microsoft 365 is not connected. Configure your own public tenantId and clientId first.'));
    if (!initialized || !pca) return Promise.reject(fail('NOT_READY', 'Await PowerDeskM365.ready() before enabling the self sign-in button.'));
    if (global.navigator.userActivation && !global.navigator.userActivation.isActive) return Promise.reject(fail('USER_ACTION_REQUIRED', 'Call signInSelf() directly from an explicit user click.'));
    if (signingIn) return Promise.reject(fail('SIGN_IN_BUSY', 'A Microsoft sign-in popup is already in progress.'));
    signingIn = true; signedInAccount = null;
    var activePca = pca, tenantAtStart = config.tenantId, promise;
    activePca.setActiveAccount(null);
    try { promise = activePca.loginPopup({ scopes: ['User.Read'], redirectUri: new URL('./auth.html', base).href, prompt: 'select_account' }); }
    catch (error) { signingIn = false; return Promise.reject(authError(error)); }
    return Promise.resolve(promise).then(async function (result) {
      var profile = await readSelfProfile(result, activePca, tenantAtStart, null);
      // Only a verified account becomes active. No token/profile copy is persisted.
      activePca.setActiveAccount(result.account);
      return profile;
    }).catch(function (error) {
      if (activePca === pca) activePca.setActiveAccount(null);
      throw authError(error);
    }).finally(function () { signingIn = false; });
  }
  async function getSignedInUser() {
    // No ready(), popup, ssoSilent(), getAllAccounts() or automatic account selection.
    // Always reverify /me; no localStorage profile is trusted as an authenticated user.
    if (!isConfigured() || !initialized || !pca || signingIn) return null;
    var activePca = pca, tenantAtStart = config.tenantId;
    try {
      var account = activePca.getActiveAccount();
      if (!account) return null;
      assertTenant({ account: account });
      var result = await activePca.acquireTokenSilent({ account: account, scopes: ['User.Read'] });
      return await readSelfProfile(result, activePca, tenantAtStart, account);
    } catch (_) {
      // No verified own profile means no schedule identity, even on field/access errors.
      // signInSelf() exposes the safe explanatory error for an explicit user attempt.
      return null;
    }
  }
  async function searchUsers(query) {
    var text = clean(query);
    if (Array.from(text).length < 2 || text.length > 128 || /[\u0000-\u001f\u007f]/.test(text)) throw fail('INVALID_QUERY', 'Enter 2 to 128 characters to search the Hanwha Power directory.');
    if (!isConfigured() || !initialized || !pca || !signedInAccount) throw fail('SIGN_IN_REQUIRED', 'Configure the connector, await ready(), then explicitly sign in before searching.');
    requirePermissions();
    var activePca = pca, tenantAtStart = config.tenantId;
    var result;
    try { result = await activePca.acquireTokenSilent({ account: signedInAccount, scopes: config.scopes.slice() }); }
    catch (error) { throw authError(error); }
    if (activePca !== pca || tenantAtStart !== config.tenantId) throw fail('CONFIG_CHANGED', 'Microsoft settings changed during the search. Sign in again.');
    assertTenant(result); assertGranted(result);
    if (!result.accessToken) throw fail('TOKEN_UNAVAILABLE', 'Microsoft did not provide a directory access token. Sign in again.');
    var companyFilter = config.companyNames.map(function (name) { return 'companyName eq ' + odata(name); }).join(' or ');
    var prefix = odata(text);
    var filter = "accountEnabled eq true and userType eq 'Member' and (" + companyFilter + ") and (endswith(mail,'@hanwha.com') or endswith(userPrincipalName,'@hanwha.com')) and (startswith(displayName," + prefix + ') or startswith(mail,' + prefix + ') or startswith(userPrincipalName,' + prefix + '))';
    var url = new URL('https://graph.microsoft.com/v1.0/users');
    url.searchParams.set('$filter', filter);
    url.searchParams.set('$select', 'id,displayName,userPrincipalName,mail,companyName,department,jobTitle,accountEnabled,userType');
    url.searchParams.set('$count', 'true'); url.searchParams.set('$top', '50');
    var response;
    try {
      response = await global.fetch(url.href, { headers: { Authorization: 'Bearer ' + result.accessToken, ConsistencyLevel: 'eventual', Accept: 'application/json' }, credentials: 'omit', cache: 'no-store', redirect: 'error' });
    } catch (_) { throw fail('GRAPH_NETWORK_ERROR', 'Microsoft Graph could not be reached. No unfiltered fallback was attempted.'); }
    if (activePca !== pca || tenantAtStart !== config.tenantId || !signedInAccount) throw fail('CONFIG_CHANGED', 'Microsoft settings changed during the search. Sign in again.');
    if (!response.ok) {
      if (response.status === 401) { signedInAccount = null; throw fail('SIGN_IN_REQUIRED', 'Microsoft Graph rejected the session. Explicitly sign in again.'); }
      if (response.status === 403) throw fail('DIRECTORY_CONSENT_REQUIRED', 'Microsoft Graph denied User.Read.All. Tenant administrator consent or directory access policy approval is required.');
      if (response.status === 429) throw fail('GRAPH_THROTTLED', 'Microsoft Graph rate-limited the directory search. Try again later.');
      throw fail('GRAPH_QUERY_FAILED', 'The constrained Microsoft Graph query was rejected (HTTP ' + response.status + '). Check advanced-query support and directory permissions. No unfiltered fallback was attempted.');
    }
    var payload = await response.json();
    if (!payload || !Array.isArray(payload.value)) throw fail('GRAPH_RESPONSE_INVALID', 'Microsoft Graph returned an invalid directory response.');
    // Single constrained page only; never follow nextLink or fetch the whole Hanwha group.
    return payload.value.slice(0, 50).map(normalize).filter(function (user) { return user.id && isEligible(user); });
  }
  global.PowerDeskM365 = Object.freeze({ ready: ready, isConfigured: isConfigured, getConfig: getConfig, configure: configure, signIn: signIn, searchUsers: searchUsers, isEligible: isEligible, signInSelf: signInSelf, getSignedInUser: getSignedInUser });
})(window);
