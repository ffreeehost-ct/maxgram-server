# MAXGRAM Admin Guide

The existing panel is the administration surface; this project does not need a
second panel. It is served by `cmd/telesrv-admin` and is reachable at the
configured `TELESRV_ADMIN_UI_ADDR`.

## What the panel provides

- **Overview:** registered-account totals, activity counters and host health
  samples, subject to the `dashboard.read` permission.
- **Accounts:** browse and inspect accounts, change supported profile fields,
  freeze/unfreeze accounts, revoke sessions and review shared-device signals.
- **Messages and chats:** inspect private and group/channel history only after
  the required permission and private-view unlock/grant.
- **Moderation:** review reported cases, claim work, decide cases and handle
  appeals with the `moderation.review` permission.
- **Operators:** create named operator accounts, change permissions, disable
  accounts and reset operator passwords with `admins.manage`.
- **Server and audit:** inspect startup logs and process state, view the audit
  trail, edit server settings and perform guarded restart/update actions.
  Settings/restart/update require `server.manage`; the audit log requires
  `audit.read`.

The panel hides sections an operator cannot access, and the server independently
enforces authorization for every API route. A hidden menu item is not the
security boundary.

## Configure the two MAXGRAM owners

Owner accounts are not seeded from usernames, hard-coded in source, or
automatically trusted because a name matches. After first-run setup, sign in
with the bootstrap operator, open **Server → Operators**, and create these two
named console accounts:

1. `HydraBrother`
2. `MaxGramAgent`

The console username rules do not accept `@`; these operator names correspond
to the requested handles without the prefix. Set separate strong passwords
privately for each person. For both accounts, select **Full access** and leave
both enabled. The permission set is identical; there is no deputy or owner
hierarchy in the current panel. Confirm both can sign in before retiring or
restricting the bootstrap credential. Keep a separate break-glass recovery
credential protected outside the repository.

If either account is already represented by a different established console
username, verify the person's identity out-of-band before granting full access.
Names alone are not proof of identity.

## Operator permissions

The operator editor groups rights by panel section and supports full access.
Grant read and manage rights separately where appropriate. In particular:

- `admins.manage` controls operator creation, privileges, enablement and
  password resets; it is not implied by another permission.
- `server.manage` exposes deployment settings, including secrets, and can
  restart/update the service.
- `messages.read` permits viewing private content and should be tightly
  restricted; private views also require the panel's view grant.
- `bots.token.read` reveals live bot credentials.

Changes use the panel's dry-run/confirm command flow and are written to the
administrative audit trail. The server refuses changes that would leave no
enabled operator able to manage operators.

## Logs and health

The dashboard reports collected host/process/database metrics available to this
build. Server Settings exposes process state and the supervisor's startup log
tail; it is not a general remote shell or an unlimited historical log browser.
Use the host service manager/journal or protected local log files for complete
runtime diagnostics. Do not expose pprof, log files, or the database to the
public network.
