# Wazuh Manager | SIEM & XDR lab

Explore security events from simulated Windows and Linux endpoints in an offline dashboard. Seven JavaScript rules flag activity such as repeated login failures, changes to monitored files and security service interruptions. Each finding includes a suggested investigation step.

**Project status** — The offline demo works with synthetic data. The [Wazuh 5.x deployment plan](docs/rollout.md) covers the manager, indexer, dashboard and agents. Live integration is pending.

## Run the demo

1. On GitHub, choose **Code → Download ZIP** and extract the archive, or clone the repository with Git.

   ```sh
   git clone https://github.com/Jishnu09-siuu/Wazuh-Managment.git
   ```

2. Open `index.html` from the project folder in a modern browser. Keep the JavaScript files alongside it. No package installation or web server is required.
3. Use **Load JSON** to analyze a redacted snapshot matching the [example format](examples/demo.json). See the [data guide](docs/data.md) for required fields, rule thresholds and the experimental scoring formula. Raw Wazuh exports need conversion first.

![Synthetic dashboard showing two active endpoints, ten events and seven findings](docs/dashboard.png)

## How the offline lab works

```mermaid
flowchart LR
    A[Sample events or local JSON] --> B[Validate and sort events]
    B --> C[Apply detection rules]
    C --> D[Calculate endpoint scores]
    D --> E[Review findings]
    E --> F[Export JSON report]
```

## Five-minute demonstration

1. Start in **Synthetic demo**. Expect 2 active endpoints, 10 events, 7 findings and 1 critical finding.
2. Select **Authentication** and WIN-01. Three failures for lab-user within five minutes produce one DET-001 finding. Compare the individual events with the Findings view.
3. In **Files**, switch to LINUX-01. Review the creation and modification of settings.ini. Use the corresponding finding to start an [incident record](docs/incident.md).
4. Choose **All endpoints**, **Findings**, then **Critical**. Review the service interruption. The separate critical CVE column describes software exposure.
5. **Export report** saves the entire analysis as JSON. Print saves the visible view through your browser. **Demo** resets the session.

## Project files

- [Lab design and rollout](docs/rollout.md) · [Inventory](config/lab.json) · [Live acceptance checklist](tests/acceptance.csv)
- [Linux FIM](config/linux-fim.xml) and [Windows FIM](config/windows-fim.xml) configuration fragments
- [Detection and scoring logic](engine.js) · [Data contract](docs/data.md) · [Example input](examples/demo.json)
- [Incident playbook](docs/incident.md) · [Offline tests](tests/engine.test.js)

## Optional terminal workflow

With an existing Node.js 22+ runtime, run these from the project directory.

```sh
node --test tests/engine.test.js
node report.js
node report.js examples/demo.json > soc-report-demo.json
```

The first command runs tests. The second prints a synthetic report. The third reads a lab JSON file and writes a new report (choose an unused filename). The tools do not contact a manager, change endpoint settings, send notifications or execute response actions. Keep actual exports and reports private.

## Deployment status

No infrastructure has been provisioned. The offline rules are JavaScript for this project, not imported Wazuh detectors. Live enrollment, ingestion, native rule creation, scheduling, notifications, response and recovery tests remain pending.
