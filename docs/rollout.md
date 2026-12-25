# Lab design and deployment gates

The following is a plan. No installation or live system changes have been made. Ask the owner before installing anything, including prerequisites, virtualization software, operating systems and agents.

```mermaid
flowchart LR
  W[WIN-01] -->|TCP 1517| M
  L[LINUX-01] -->|TCP 1517| M
  subgraph SOC-01
    M[Manager] --> I[Indexer and detectors]
    D[Dashboard] --> I
    D --> M
  end
  A[Administrator] -->|HTTPS 443| D
```

## Weeks 1–2 · Infrastructure

1. Review [lab.json](../config/lab.json). Verify available memory, architecture, disk, IP conflicts, Windows licensing and whether existing virtualization software supports both guests. Start with a single endpoint if needed.
2. Confirm the selected Wazuh release. This design assumes 5.x. Check the [quickstart](https://documentation.wazuh.com/current/quickstart.html) and [component communication](https://documentation.wazuh.com/current/getting-started/architecture.html) for that release. Obtain approval for the named installations and target machines.
3. After approval, build a private lab, synchronize clocks and snapshot the guests. Use the all-in-one assistant on SOC-01. Restrict dashboard access to the administrator and agent traffic to the lab. Keep indexer and manager APIs internal. Permit necessary outbound update traffic.
4. Verify certificates, store credentials outside the repository and create a limited analyst account. Record exact versions and service health. Stop if the dashboard cannot query the indexer.

## Weeks 3–4 · Endpoint evidence

1. After agent installation approval, use the [agent guide](https://documentation.wazuh.com/current/installation-guide/wazuh-agent/index.html) to enroll each endpoint under its inventory name. Verify its identity, heartbeat and timestamp before adding another.
2. Verify Windows Security, System and Application logs and Linux authentication and sudo events. Compare source and dashboard timestamps. Check event indexing settings before expecting raw events.
3. For [file monitoring](https://documentation.wazuh.com/current/user-manual/capabilities/file-integrity/basic-settings.html), back up the agent configuration and create the designated empty lab directory first. Merge only the directories element from the matching XML fragment into the existing enabled syscheck section within ossec_config. Preserve other entries. Validate the configuration and reload according to the selected release. Restore the backup if validation fails.
4. Wait for the baseline scan to finish. Create, change and delete only a disposable test file. Capture evidence for each change. Record software inventory, vulnerability feed freshness, applicable SCA checks and baseline scores. Unknown data must remain unknown.

## Weeks 5–6 · Detection and response

- Match [local rule definitions](data.md) to actual normalized fields using redacted events. Inspect built-in coverage first. Configure missing detections in a lab policy using the [data analysis guide](https://documentation.wazuh.com/current/user-manual/data-analysis/index.html). Verify scheduled detector intervals and both positive and negative cases. Record native IDs beside project IDs.
- Build saved views for authentication, file activity, vulnerability status and assessments. Verify host and time filters. Compare [findings](https://documentation.wazuh.com/current/user-manual/data-analysis/findings.html) with original events.
- Keep response in review mode. Draft a test notification with host, UTC time, rule, priority and evidence reference. Obtain permission before sending to a controlled destination. Never include raw logs or credentials.

## Weeks 7–8 · Acceptance and recovery

Complete [acceptance.csv](../tests/acceptance.csv). Record median and maximum delay for comparable events, including detector scheduling. Target under 60 seconds for selected real-time events and under two minutes for notifications. Record exceptions for scheduled jobs. Review three case records, compare before/after results for three approved improvements and document false positives.

Estimate retention from observed daily index growth and available disk. Back up configuration and index snapshots separately. Verify restoration in an isolated environment before relying on backups. Review access, disk and disconnected agents weekly. The single central VM remains a single point of failure.
