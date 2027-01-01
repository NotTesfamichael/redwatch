# Notifications

Redwatch sends a message when it starts, and after a check that updated something, found an update it may not install, or failed. Quiet checks stay quiet.

```sh
redwatch --notification-url "discord://token@webhook-id"
```

Repeat the option for more services. In a variable, separate the addresses with spaces.

| Service | Address |
|---|---|
| Discord | `discord://token@webhook-id` |
| Slack | `slack://hook:A-B-C@webhook` |
| Teams | `teams+https://` and the rest of the webhook's address |
| Telegram | `telegram://token@telegram?chats=id,@channel` |
| Email | `smtp://user:password@host:587/?from=a@x.org&to=b@x.org` |
| Mattermost | `mattermost://name@host/token/channel` |
| Gotify | `gotify://host/token?priority=5` |
| ntfy | `ntfy://ntfy.sh/topic` or `ntfy://user:password@host/topic` |
| Pushover | `pushover://shoutrrr:token@user` |
| Any webhook | `generic://host/path?template=json` |
| Redwatch's own log | `logger://` |

Where to find the parts:

- **Discord:** a webhook address ends in `/webhooks/<webhook-id>/<token>`.
- **Slack:** it ends in `/services/A/B/C`.
- **Teams:** copy the address of a workflow that posts to a channel, and write `teams+` in front.

Add `?disabletls=yes` for Gotify, ntfy, Mattermost or generic services that only speak HTTP.

`generic://` posts the plain text. With `template=json` it posts `{"title": ..., "message": ...}`.

## Less, or different

| Option | Effect |
|---|---|
| `--notifications-level error` | Only failures |
| `--no-startup-message` | Nothing at the start |
| `--notification-title-tag home` | Titles begin with `[home]` |
| `--notifications-hostname box` | Another host name in titles |
| `--notification-skip-title` | No titles |

To change the text itself, write a [template](/notifications/templates).

A message that cannot be sent is logged, and never stops an update.
