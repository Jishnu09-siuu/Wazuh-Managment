# Incident review worksheet

Copy this worksheet into a private location for each case.

| Field | Record |
|---|---|
| Case ID / owner / status | |
| UTC window / host / rule / severity | |
| Evidence references and source timestamps | |
| Expected activity or change ticket | |
| Affected accounts, files and services | |
| Disposition and rationale | |
| Approved action, approver and rollback | |
| Verification and recovery time | |
| Follow-up and responsible person | |

## Review sequence

1. Confirm host identity, clock and agent freshness. Preserve the original evidence privately.
2. Review adjacent events and the change calendar. Distinguish an approved change, a false positive and a suspected incident. Record uncertainty.
3. For login failures check account ownership and subsequent successful logins. For file changes compare the prior hash, approved version and owner. For a service stop check maintenance records and independent service health.
4. Escalate confirmed or unresolved high-impact activity to the authorized owner. Record the decision before containment. Avoid automated account lockouts or network changes.
5. Verify the endpoint is healthy, telemetry resumed and the issue no longer recurs. Reopen if the evidence is incomplete.

## Worked example · synthetic data only

LAB-001, WIN-01, DET-001. Three failures for lab-user occurred from 09:07:00 through 09:09:30 UTC on 15 December 2026. The interval is 150 seconds. The sample contains no successful login evidence. Leave the case open pending account-owner confirmation and source log review. No containment action was taken.
