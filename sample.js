const demo = {
  "endpoints":[
    {"host":"WIN-01","status":"active","sca":84,"critical":0,"high":2},
    {"host":"LINUX-01","status":"active","sca":92,"critical":1,"high":0}
  ],
  "events":[
    {"time":"2026-12-15T09:07:00Z","host":"WIN-01","type":"login_failed","detail":"lab-user"},
    {"time":"2026-12-15T09:08:01Z","host":"WIN-01","type":"login_failed","detail":"lab-user"},
    {"time":"2026-12-15T09:09:30Z","host":"WIN-01","type":"login_failed","detail":"lab-user"},
    {"time":"2026-12-15T09:15:00Z","host":"LINUX-01","type":"file_created","detail":"/opt/wazuh-lab/settings.ini"},
    {"time":"2026-12-15T09:27:00Z","host":"LINUX-01","type":"file_modified","detail":"/opt/wazuh-lab/settings.ini"},
    {"time":"2026-12-15T10:02:00Z","host":"WIN-01","type":"admin_added","detail":"training-admin"},
    {"time":"2026-12-15T10:26:00Z","host":"WIN-01","type":"file_deleted","detail":"C:\\WazuhLab\\sample.txt"},
    {"time":"2026-12-15T11:55:00Z","host":"LINUX-01","type":"agent_offline","detail":"Heartbeat missing"},
    {"time":"2026-12-15T11:59:00Z","host":"LINUX-01","type":"agent_online","detail":"Connection restored"},
    {"time":"2026-12-15T12:35:00Z","host":"WIN-01","type":"service_stopped","detail":"Lab security service"}
  ]
}
