# MAXGRAM localization

The admin web client has a browser-local language selector with Russian
(default), Ukrainian and English. The selected language is stored in this
browser's local storage and does not change server data, operator permissions,
or MTProto protocol values.

## Current coverage

The localized UI includes the navigation shell, sign-in labels, the first-run
welcome/identity steps, and the PostgreSQL/media storage step. Other admin
sections, portions of the first-run wizard, server-generated errors, email/SMS
templates and notification bodies still contain English text. This is a
foundation, not a claim that the entire panel or server is fully translated.

The locale catalog is `cmd/telesrv-admin/web/src/i18n.tsx`. Its `Record` type
requires every catalog key to be provided for all three languages; missing keys
fail TypeScript compilation instead of silently rendering an empty translation.
Do not add empty translation values. Keep protocol method names, permission
identifiers, environment variables, database values and log keys stable; only
translate their user-facing labels and explanatory text.

## Adding translations

1. Add a stable key and English source text to the catalog.
2. Add Russian and Ukrainian translations for that same key.
3. Use `useLanguage()` in React UI and `t(key)` for visible text and
   accessibility labels.
4. Run `npm run build` in `cmd/telesrv-admin/web` to check type and bundle
   consistency.
5. Add UI coverage for any new high-impact setup/authentication flow.

Server/API error localization is not implemented. Keep machine-readable error
codes stable and add locale-aware presentation at the UI boundary before
translating those messages.
