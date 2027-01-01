# Schedule

Redwatch checks once a day, counted from its start, unless you say otherwise.

## At an interval

```sh
redwatch --interval 6h
```

A plain number means seconds. Durations combine: `1h30m`, `3d12h`.

## At a set time

```sh
redwatch --schedule "0 4 * * *"
```

This is a cron expression: minute, hour, day, month, weekday. Six fields put seconds first, so `0 0 4 * * *` is also four in the morning. `@daily`, `@hourly` and `@every 6h` work too.

Times are UTC in the container. Set `TZ` for your own zone:

```sh
docker run -d -e TZ=Africa/Addis_Ababa ... redwatch --schedule "0 4 * * *"
```

You can use `--interval` or `--schedule`, not both.

## Right away, or once

- `--update-on-start` also checks when it starts.
- `--run-once` checks once and exits. The exit code is 1 when an update failed.
- `--porcelain v1` does the same and prints one line per container for scripts.

## Wait before using a new image

```sh
redwatch --cooldown-delay 3d
```

Images younger than three days are left for later, so others find the worst problems first. The age comes from the image's own creation date. An image without a true date, as some build tools make, is not held back.
