# Hooks

Run a command in a container around its update, for example to save data first. Switch them on with `--enable-lifecycle-hooks`, and put the commands in labels:

```yaml
labels:
  redwatch.lifecycle.pre-update: /app/backup.sh
  redwatch.lifecycle.pre-update-timeout: "5"
  redwatch.lifecycle.post-update: /app/migrate.sh
```

| Label | Runs |
|---|---|
| `redwatch.lifecycle.pre-check` | In every watched container, before each check |
| `redwatch.lifecycle.pre-update` | In the old container, before it is stopped |
| `redwatch.lifecycle.post-update` | In the new container, once it runs |
| `redwatch.lifecycle.post-check` | In every watched container, after each check |

The command runs with `sh -c` inside the container, so the image needs a shell.

## Say "not now"

When `pre-update` ends with exit code 75, the update waits for the next check. Use it while a job is running:

```sh
#!/bin/sh
[ -e /tmp/busy ] && exit 75
exit 0
```

## Time limits

`pre-update-timeout` and `post-update-timeout` are in minutes, and 1 by default.
