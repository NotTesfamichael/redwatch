# Labels

Put these on the containers Redwatch watches. Docker only takes labels when it creates a container.

| Label | What it does |
|---|---|
| `redwatch.enable` | `false` leaves the container alone. `true` selects it under `--label-enable` |
| `redwatch.monitor-only` | Report new images only |
| `redwatch.no-pull` | Use only images already downloaded |
| `redwatch.scope` | Which instance looks after it |
| `redwatch.depends-on` | Names of containers it needs, separated by commas |
| `redwatch.settle-time` | How long a new version must keep running, such as `30s`. `0` does not wait |
| `redwatch.stop-signal` | The signal that stops it |
| `redwatch.lifecycle.pre-check` | Command before each check |
| `redwatch.lifecycle.pre-update` | Command before its update. Exit code 75 postpones it |
| `redwatch.lifecycle.pre-update-timeout` | Minutes that may take, 1 by default |
| `redwatch.lifecycle.post-update` | Command after its update |
| `redwatch.lifecycle.post-update-timeout` | Minutes that may take, 1 by default |
| `redwatch.lifecycle.post-check` | Command after each check |

Lifecycle labels need `--enable-lifecycle-hooks`. See [Hooks](/guide/hooks).

The image sets `redwatch.instance` on itself. Do not use it elsewhere.
