# Browser Testing

- Operational filter verified
- Degraded filter verified
- Outage filter verified
- Form validation verified
- Valid submission verified

# Failed Check

Root Cause:
Form ID validation was tested.

Fix:
Restored the correct form ID.

# Rollback

If a faulty deployment reaches production,
the previous working commit can be restored
and redeployed.
