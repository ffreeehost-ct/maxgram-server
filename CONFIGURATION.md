# MAXGRAM configuration

`internal/config/config.go` and `.env.example` are authoritative for names,
defaults and validation. The full setting reference is
[`docs/configuration.en.md`](docs/configuration.en.md); setup and hosting steps
are in [`DEPLOYMENT.md`](DEPLOYMENT.md).

## First-run essentials

`owpengram-ctl` creates `.env` from `.env.example`, generates missing admin
secrets, starts the panel, and waits for the storage step before starting the
server. Use `./owpengram-server.sh` so embedded PostgreSQL and child processes
are supervised together. Configure database, media storage, server identity,
public address, and initial operator through the setup wizard.

The panel default is loopback-only. For remote setup, use an SSH tunnel to
`127.0.0.1:2600`; do not open the admin port on an internet-facing firewall.

## Important settings

- `TELESRV_LISTEN`: MTProto and same-port HTTP/WebSocket listener, default
  `0.0.0.0:2398`.
- `TELESRV_ADVERTISE_IP`: client-reachable IP address, not a hostname.
- `TELESRV_POSTGRES_MODE`: `embedded` or `external`; the wizard writes selected
  values into `.env`.
- `TELESRV_POSTGRES_DSN`: required for external PostgreSQL.
- `TELESRV_PHONE_CODE_DELIVERY_PROVIDER`: `development` or `webhook`; do not
  use development mode for real phone login.
- `TELESRV_ADMIN_UI_ADDR`: local operator UI listener; keep it private.
- `TELESRV_PUBLIC_APP_NAME`: display name for public landing pages; defaults to
  MAXGRAM. The server's configured identity can separately override its
  network-visible server name.
- `TELESRV_RSA_KEY`: stable MTProto server private key path. Back it up securely.

The server retains historical OwpenGram names in internal module paths, config
keys, database migration history, and well-known protocol URLs where changing
them would risk compatibility. These names are not secrets. Never replace
technical identifiers as a branding-only change.
