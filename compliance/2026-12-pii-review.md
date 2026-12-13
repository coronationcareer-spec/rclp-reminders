# P2 review - SMS reminder services (December 2026)

**Scope:** handling of customer phone number in `rclp-reminders`.
**Required by:** Compliance, for the annul insurer privacy review.

## Findings (lines as reviewed)

1. Full customer name and phone number written to logs:
https://github.com/coronationcareer-spec/rclp-reminders/blob/57c46d42d1d5ea3a1eaecf96a3bd7f7d0979b5da/src/reminders.js#L7

2. Raw phone number included in a validation error message:
https://github.com/coronationcareer-spec/rclp-reminders/blob/54c0d650f3a94c4358020c9b6e3d8b6cbb78e9c5/src/reminders.js#L6

