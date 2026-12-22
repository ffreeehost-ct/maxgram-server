# MAXGRAM security notes

## Production setup

- Do not use the fixed `TELESRV_DEV_AUTH_CODE` in a production phone-login
  deployment. Configure the existing OTP webhook provider or a supported email
  provider and test delivery/rejection/timeout behavior with the provider.
  The server owns code generation, expiry, attempt limits and verification;
  it does not pretend a development code was sent as an SMS.
- Keep `TELESRV_ADMIN_UI_ADDR`, `TELESRV_ADMIN_API_ADDR` and
  `TELESRV_DEBUG_ADDR` bound to loopback or disabled. Reach the UI with an SSH
  tunnel or a separately secured private network. Do not publish admin/API,
  pprof, PostgreSQL, or object-storage management ports.
- Use unique secrets from a secret manager or protected service environment.
  Do not commit `.env`, DSNs, webhook credentials, bot tokens, private keys or
  operator passwords. Keep `data/server_rsa.pem` stable and private.
- Keep PostgreSQL and media on persistent, backed-up storage; restrict database
  connectivity to the application host/network and require TLS for remote
  database connections.
- Use least-privilege panel operators. `server.manage`, `admins.manage`,
  `messages.read`, and `bots.token.read` are especially sensitive.

## Existing protections

The panel uses signed sessions, CSRF/origin checks on mutations, current
operator-state checks, password hashing, route-scoped permissions and an audit
trail. Admin API master and scoped tokens are separate; scoped tokens are
permission-limited. These controls do not make a publicly exposed panel safe:
network isolation and credential management remain required.

The server has configurable connection/RPC limits and bounded delivery and
storage paths. See `docs/configuration.en.md` for listener and resource settings.
No claim of a completed independent penetration test is made by this document.

## Incident and update practices

Back up the database, media and key/configuration files before upgrades. Test a
restore separately. Review the audit trail and host logs after privileged
changes. Rotate leaked credentials immediately; changing an environment value
alone does not revoke external copies or already-issued credentials.
