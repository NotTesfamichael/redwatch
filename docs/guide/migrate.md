# Move from Watchtower

Redwatch keeps Watchtower's option names and notification addresses. Its variables and labels carry its own name, so two renames are needed.

| | Watchtower | Redwatch |
|---|---|---|
| Variables | `WATCHTOWER_...` | `REDWATCH_...` |
| Labels | `com.centurylinklabs.watchtower....` | `redwatch....` |
| Metrics | `watchtower_...` | `redwatch_...` |

## In a Compose file

Look at the result before you replace your file:

```sh
sed -e 's/WATCHTOWER_/REDWATCH_/g' \
    -e 's/com\.centurylinklabs\.watchtower\./redwatch./g' \
    compose.yaml > compose.redwatch.yaml
diff compose.yaml compose.redwatch.yaml
```

Then change the image, and recreate the containers whose labels changed with `docker compose up -d`. A label only counts once the container has been recreated.

::: warning Old labels are not read
A container with `com.centurylinklabs.watchtower.enable=false` is an ordinary container to Redwatch, and would be updated. Rename the labels before you start it, and check with `--run-once --monitor-only`.
:::

## Before you start it

Stop Watchtower. Two updaters would work against each other.

## What behaves differently

- A failed update is undone. See [How an update works](/guide/updates).
- Volumes without a name are kept.
- Registry certificates are always checked.
- `/v1/update` answers with a report as JSON when the update is done.
- An option Redwatch does not know stops the start, so nothing is ignored in silence.

Not available: `--notification-gotify-tls-skip-verify`, `--notification-log-stdout`, `--notification-msteams-data`, and [parts of the template language](/notifications/templates#what-is-not-there).

The maintained fork of Watchtower has more options than the original. Those are not covered here. See [the comparison](/about/comparison).
