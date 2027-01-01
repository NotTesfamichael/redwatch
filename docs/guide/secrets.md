# Secrets

Passwords on a command line show up in `docker inspect`. These options accept the path of a file instead, starting with `/`:

- `--http-api-token`
- `--notification-url`, where the file may hold several addresses
- `--notification-slack-hook-url`, `--notification-msteams-hook`, `--notification-gotify-token`
- `--notification-email-server-password`
- `REPO_USER` and `REPO_PASS`

With Compose:

```yaml
services:
  redwatch:
    image: redwatch
    environment:
      REDWATCH_NOTIFICATION_URL: /run/secrets/notify
    secrets: [notify]
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
secrets:
  notify:
    file: ./notify.txt
```

Redwatch keeps tokens, passwords and webhook addresses out of its log.
