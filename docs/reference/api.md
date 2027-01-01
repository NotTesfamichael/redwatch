# HTTP API

```sh
docker run -d --name redwatch -p 8080:8080 \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -e REDWATCH_HTTP_API_TOKEN=change-me \
  redwatch --http-api-update --http-api-metrics
```

Every request needs the token:

```sh
curl -X POST -H "Authorization: Bearer change-me" http://localhost:8080/v1/update
```

The API speaks plain HTTP. Put it behind a proxy with TLS when it leaves your network.

## Start an update

`POST /v1/update` or `GET /v1/update` checks all watched containers, and answers when that is done.

Add `?image=ghcr.io/me/app` for only the containers that run this image, and repeat it or use commas for more. Leave the tag out. This also retries a version that failed before.

The answer is the report:

```json
{
  "report": {
    "scanned": [ { "id": "...", "name": "web", "currentImageId": "...", "latestImageId": "...", "imageName": "ghcr.io/me/app:latest", "state": "Updated" } ],
    "updated": [], "failed": [], "skipped": [], "stale": [], "fresh": []
  },
  "title": "", "host": "", "entries": []
}
```

::: tip The schedule stops
With `--http-api-update`, Redwatch checks only when asked. Add `--http-api-periodic-polls` to keep the schedule as well.
:::

## Metrics

`GET /v1/metrics` answers in the format Prometheus reads.

| Metric | What it counts |
|---|---|
| `redwatch_containers_scanned` | Containers looked at in the last session |
| `redwatch_containers_updated` | Containers updated, or with an update available |
| `redwatch_containers_update_available` | Containers left alone although a newer image exists |
| `redwatch_containers_failed` | Containers whose update failed |
| `redwatch_scans_total` | Sessions since the start |

```yaml
scrape_configs:
  - job_name: redwatch
    metrics_path: /v1/metrics
    authorization: { credentials: change-me }
    static_configs: [{ targets: ["redwatch:8080"] }]
```

## Answers

| Code | Meaning |
|---|---|
| 200 | Done |
| 401 | The token is missing or wrong |
| 404 | No such address, or this part is not switched on |
| 502 | Docker could not be reached |

Redwatch does one thing at a time. A request during a check waits for it to end.
