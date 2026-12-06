# Input

- Run ID: 20261205-002345-grouped-new-property-notifications
- Status: planned

## Task

Group matching new properties into one notification per user, with structured persistence, deduplication, and Expo app support.

## Scope and acceptance criteria

- Four compatible properties create one notification containing four IDs per user.
- Inactive, incompatible, and previously notified properties are excluded.
- Category and push preferences remain independent; push carries structured group data.
- Inbox displays the count and opens the existing property feed filtered by those IDs.
- Legacy single-property notifications and other notification types continue to work.
- The new-property job remains scheduled every minute.
- Backend tests and frontend typecheck pass.

## Constraints

Do not read or change `.env`. Do not add a screen or dependency. Add only a structured notification-to-advertisement association migration, retaining the legacy `advertisement_id` column. Preserve unrelated existing changes.
