# Options

Every option works on the command line and as a variable. The command line wins. Names of containers
to watch go at the end: `redwatch --cleanup web db`.

A switch takes `true`, `1` or `t` as its variable's value, and `false`, `0` or `f`. An empty variable
counts as not set. `redwatch --help` prints this list.

<div class="options">

## Docker

| Option | What it does | Default |
|---|---|---|
| `-H`, `--host`<small>DOCKER_HOST</small> | Docker socket: unix:///path or tcp://host:port | `unix:///var/run/docker.sock` |
| `-v`, `--tlsverify`<small>DOCKER_TLS_VERIFY</small> | Reach Docker over TLS with ca.pem, cert.pem and key.pem from DOCKER_CERT_PATH |  |
| `--cert-path`<small>DOCKER_CERT_PATH</small> | Folder with the certificates for `--tlsverify` | `/certs` |
| `-a`, `--api-version`<small>DOCKER_API_VERSION</small> | Docker API version; agreed with the engine when empty |  |

## When to check

| Option | What it does | Default |
|---|---|---|
| `-i`, `--interval`<small>REDWATCH_POLL_INTERVAL</small> | Seconds between checks, or a duration such as 6h (default 24h) |  |
| `-s`, `--schedule`<small>REDWATCH_SCHEDULE</small> | Cron expression with five fields, or six with seconds first |  |
| `--update-on-start`<small>REDWATCH_UPDATE_ON_START</small> | Also check right after starting |  |
| `-R`, `--run-once`<small>REDWATCH_RUN_ONCE</small> | Check once and exit |  |
| `-P`, `--porcelain`<small>REDWATCH_PORCELAIN</small> | Check once and print results for scripts; the only version is v1 |  |

## Which containers

| Option | What it does | Default |
|---|---|---|
| `-e`, `--label-enable`<small>REDWATCH_LABEL_ENABLE</small> | Only watch containers with the enable label |  |
| `-x`, `--disable-containers`<small>REDWATCH_DISABLE_CONTAINERS</small> | Containers to leave alone, separated by commas |  |
| `--include-restarting`<small>REDWATCH_INCLUDE_RESTARTING</small> | Also watch restarting containers |  |
| `-S`, `--include-stopped`<small>REDWATCH_INCLUDE_STOPPED</small> | Also watch created and stopped containers |  |
| `--label-take-precedence`<small>REDWATCH_LABEL_TAKE_PRECEDENCE</small> | Let labels override options |  |
| `--scope`<small>REDWATCH_SCOPE</small> | Only watch containers with this scope label; none for those without |  |

## How to update

| Option | What it does | Default |
|---|---|---|
| `-t`, `--stop-timeout`<small>REDWATCH_TIMEOUT</small> | How long a container gets to stop | `10s` |
| `--cooldown-delay`<small>REDWATCH_COOLDOWN_DELAY</small> | Ignore images younger than this, such as 24h or 3d | `0` |
| `--settle-time`<small>REDWATCH_SETTLE_TIME</small> | How long a new container must keep running before the old one is removed | `5s` |
| `--no-pull`<small>REDWATCH_NO_PULL</small> | Only look at images already downloaded |  |
| `--no-restart`<small>REDWATCH_NO_RESTART</small> | Remove outdated containers and let something else start them |  |
| `-c`, `--cleanup`<small>REDWATCH_CLEANUP</small> | Remove old images after an update |  |
| `--remove-volumes`<small>REDWATCH_REMOVE_VOLUMES</small> | Give updated containers new anonymous volumes and delete the old ones |  |
| `-m`, `--monitor-only`<small>REDWATCH_MONITOR_ONLY</small> | Report new images without updating |  |
| `--revive-stopped`<small>REDWATCH_REVIVE_STOPPED</small> | Start stopped containers once updated |  |
| `--enable-lifecycle-hooks`<small>REDWATCH_LIFECYCLE_HOOKS</small> | Run the commands in lifecycle labels |  |
| `--rolling-restart`<small>REDWATCH_ROLLING_RESTART</small> | Replace containers one at a time |  |
| `--warn-on-head-failure`<small>REDWATCH_WARN_ON_HEAD_FAILURE</small> | always, auto or never | `auto` |

## HTTP API

| Option | What it does | Default |
|---|---|---|
| `--http-api-update`<small>REDWATCH_HTTP_API_UPDATE</small> | Serve /v1/update |  |
| `--http-api-metrics`<small>REDWATCH_HTTP_API_METRICS</small> | Serve /v1/metrics for Prometheus |  |
| `--http-api-token`<small>REDWATCH_HTTP_API_TOKEN</small> | Bearer token the API asks for, or a file holding it |  |
| `--http-api-periodic-polls`<small>REDWATCH_HTTP_API_PERIODIC_POLLS</small> | Keep checking on schedule while /v1/update is on |  |
| `--http-api-port`<small>REDWATCH_HTTP_API_PORT</small> | API port | `8080` |

## Notifications

| Option | What it does | Default |
|---|---|---|
| `--notification-url`<small>REDWATCH_NOTIFICATION_URL</small> | Where to send notifications; repeat or separate with spaces |  |
| `--notification-template`<small>REDWATCH_NOTIFICATION_TEMPLATE</small> | default, porcelain.v1.summary-no-log, json.v1, a Go template, or a file holding one | `default` |
| `--notification-report`<small>REDWATCH_NOTIFICATION_REPORT</small> | Give the template the session report, not just lines of news |  |
| `--notification-title-tag`<small>REDWATCH_NOTIFICATION_TITLE_TAG</small> | Text in brackets at the start of titles |  |
| `--notification-skip-title`<small>REDWATCH_NOTIFICATION_SKIP_TITLE</small> | Send no titles |  |
| `--notifications-hostname`<small>REDWATCH_NOTIFICATIONS_HOSTNAME</small> | Host name used in titles |  |
| `--notifications-level`<small>REDWATCH_NOTIFICATIONS_LEVEL</small> | warn or error sends only failures | `info` |
| `--notifications-delay`<small>REDWATCH_NOTIFICATIONS_DELAY</small> | Seconds to wait before sending | `0` |
| `-n`, `--notifications`<small>REDWATCH_NOTIFICATIONS</small> | Older way to choose email, slack, msteams or gotify |  |

## Slack, Teams, Gotify and email without an address

| Option | What it does | Default |
|---|---|---|
| `--notification-slack-hook-url`<small>REDWATCH_NOTIFICATION_SLACK_HOOK_URL</small> | Slack or Discord webhook address |  |
| `--notification-slack-identifier`<small>REDWATCH_NOTIFICATION_SLACK_IDENTIFIER</small> | Sender name, for older Slack webhooks |  |
| `--notification-slack-channel`<small>REDWATCH_NOTIFICATION_SLACK_CHANNEL</small> | Channel, for older Slack webhooks |  |
| `--notification-slack-icon-emoji`<small>REDWATCH_NOTIFICATION_SLACK_ICON_EMOJI</small> | Emoji icon, for older Slack webhooks |  |
| `--notification-slack-icon-url`<small>REDWATCH_NOTIFICATION_SLACK_ICON_URL</small> | Icon address, for older Slack webhooks |  |
| `--notification-msteams-hook`<small>REDWATCH_NOTIFICATION_MSTEAMS_HOOK_URL</small> | Teams webhook address |  |
| `--notification-email-from`<small>REDWATCH_NOTIFICATION_EMAIL_FROM</small> | Sender of emails |  |
| `--notification-email-to`<small>REDWATCH_NOTIFICATION_EMAIL_TO</small> | Receivers of emails, separated by commas |  |
| `--notification-email-server`<small>REDWATCH_NOTIFICATION_EMAIL_SERVER</small> | Mail server |  |
| `--notification-email-server-port`<small>REDWATCH_NOTIFICATION_EMAIL_SERVER_PORT</small> | Mail server port | `25` |
| `--notification-email-server-user`<small>REDWATCH_NOTIFICATION_EMAIL_SERVER_USER</small> | Mail server user |  |
| `--notification-email-server-password`<small>REDWATCH_NOTIFICATION_EMAIL_SERVER_PASSWORD</small> | Mail server password, or a file holding it |  |
| `--notification-email-server-tls-skip-verify`<small>REDWATCH_NOTIFICATION_EMAIL_SERVER_TLS_SKIP_VERIFY</small> | Send emails without TLS |  |
| `--notification-email-subjecttag`<small>REDWATCH_NOTIFICATION_EMAIL_SUBJECTTAG</small> | Same as `--notification-title-tag` |  |
| `--notification-email-delay`<small>REDWATCH_NOTIFICATION_EMAIL_DELAY</small> | Same as `--notifications-delay` | `0` |
| `--notification-gotify-url`<small>REDWATCH_NOTIFICATION_GOTIFY_URL</small> | Gotify server address |  |
| `--notification-gotify-token`<small>REDWATCH_NOTIFICATION_GOTIFY_TOKEN</small> | Gotify application token |  |

## Output

| Option | What it does | Default |
|---|---|---|
| `--no-startup-message`<small>REDWATCH_NO_STARTUP_MESSAGE</small> | Do not send a notification on start |  |
| `-l`, `--log-format`<small>REDWATCH_LOG_FORMAT</small> | auto, logfmt, pretty or json | `auto` |
| `--log-level`<small>REDWATCH_LOG_LEVEL</small> | error, warn, info, debug or trace | `info` |
| `-d`, `--debug`<small>REDWATCH_DEBUG</small> | Same as `--log-level debug` |  |
| `--trace`<small>REDWATCH_TRACE</small> | Same as `--log-level trace` |  |
| `--no-color`<small>REDWATCH_NO_COLOR</small> | Same as `--log-format logfmt` |  |

</div>

Three more variables hold the login for private registries: `REPO_USER`, `REPO_PASS` and
`REPO_REGISTRY`. See [Private registries](/guide/registries).
