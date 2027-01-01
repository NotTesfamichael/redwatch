# Choose containers

Without any choice, Redwatch watches every running container.

## By name

Names go at the end of the command. Each may be a regular expression, and has to match the whole name.

```sh
redwatch web db 'worker-.*'
```

Leave some out with `--disable-containers db,cache`.

## By label

Leave one container out:

```yaml
labels:
  redwatch.enable: "false"
```

Or turn it around: with `--label-enable`, only containers with `redwatch.enable: "true"` are watched.

## Only tell me

`--monitor-only` reports new images and updates nothing. For one container, use the label `redwatch.monitor-only: "true"`.

An option and a label add up: either one switches it on. With `--label-take-precedence` the label decides, so `"false"` on a container wins over the option.

## Several instances

Give each instance and its containers a scope:

```yaml
services:
  redwatch:
    image: redwatch
    command: --interval 1h --scope production
    labels:
      redwatch.scope: production
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
  web:
    image: ghcr.io/me/web
    labels:
      redwatch.scope: production
```

`--scope none` watches the containers that have no scope.

## Stopped and restarting ones

`--include-stopped` updates stopped containers and leaves them stopped. `--revive-stopped` starts them. `--include-restarting` adds those that are restarting.

## Never touched

- Containers from `docker compose run`
- Containers pinned to exact content, as in `nginx@sha256:...`
