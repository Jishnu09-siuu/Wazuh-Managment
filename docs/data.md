# Preparing a local snapshot

Use [demo.json](../examples/demo.json) as the input template for Load JSON or report.js. The browser accepts files up to 1 MB. Work on a redacted copy. Raw Wazuh exports require mapping first. Snapshot inputs represent one observation window, preferably the same duration each time.

| Field | Format |
|---|---|
| endpoints[].host | Unique, nonempty endpoint name |
| status | active, offline or unknown at the end of the window |
| sca | Integer percentage of passed applicable configuration checks |
| critical, high | Counts of distinct open CVEs per severity on that host |
| events[].time | UTC timestamp in YYYY-MM-DDTHH:mm:ssZ format |
| host | Exact match to an endpoint |
| type, detail | Use the table below. Detail must be a nonempty string |

Use null for unavailable counts or assessment values. Names and details are limited to 300 characters. Supply chronological evidence from normalized events, not just findings. Remove duplicates before analysis, including multiple copies from different policies. For live data verify field mappings against a redacted record from the deployed release. Never include credentials, tokens or full raw logs.

| Event | Detail | Local rule |
|---|---|---|
| login_failed | Normalized account name | DET-001 at three failures per host and account within 300 seconds. Further failures are suppressed until fewer than three previous failures remain in the window. |
| admin_added | Account granted admin membership | DET-002 |
| file_modified | Monitored file path | DET-003 |
| service_stopped | Monitored security service name | DET-004 |
| file_created | Monitored file path | DET-005 |
| agent_offline | Reason or status message | DET-006 |
| file_deleted | Monitored file path | DET-007 |
| agent_online | Recovery message | Context only |

The snapshot supplies current status independently of historical events. Findings flag activity for review. An approved change can also generate a finding.

## Interpreting the score

For active endpoints with complete data, round the weighted sum below. Each component has a floor of zero.

- 30% vulnerability score = 100 − 30 per critical CVE − 10 per high CVE
- 25% SCA pass percentage
- 20% findings score = 100 − 25 per critical − 10 per high − 5 per medium
- 15% file score = 100 − 20 per monitored file change
- 10% availability score = 100 for active endpoints

File changes intentionally affect two components. This experimental rubric can penalize routine maintenance and incomplete event coverage can inflate scores. Compare equal windows and investigate critical findings independently. Missing inputs or inactive agents produce no score. This is a lab metric, not an official Wazuh risk rating.
