# How an update works

Redwatch looks at each container's image name, asks the registry for its digest, and compares it with the one you have. Only when they differ does Docker download anything.

## The swap

1. The running container is renamed to `<name>-redwatch-old-<id>`.
2. A new container is created with its name and settings, from the new image.
3. The old container is stopped, and the new one is started.
4. Redwatch watches the new one for a moment.
5. The old container is removed. With `--cleanup`, its image is too.

Settings you chose carry over: variables, networks with their aliases and fixed addresses, volumes, limits, labels and health checks. Settings that came from the old image are left out, so the new image can supply its own.

## When the new version fails

The new container has to keep running for five seconds. It has failed when it

- cannot be created or started,
- stops with an error, or keeps restarting,
- reports `unhealthy` through its health check.

Then it is removed, and the old container gets its name back and runs again. A container that finishes its work with exit code 0 counts as working, and one that reports `healthy` early ends the wait.

Change the wait for all containers with `--settle-time 30s`, or for one with a label:

```yaml
labels:
  redwatch.settle-time: 1m
```

`0` switches it off. The wait catches early crashes, not every problem: a version that breaks after an hour stays.

## A failed version is not tried again

Trying it at every check would interrupt the container each time. Redwatch waits for the next image instead. It forgets this when it restarts, and you can ask for another try [through the API](/reference/api).

## When Redwatch itself is interrupted

If Redwatch is killed or the machine restarts halfway, the next start looks for containers set aside and finishes the update or undoes it.

## Containers that depend on each other

Those a container needs are started before it and stopped after it. Redwatch learns the order from

- `depends_on` in Compose,
- the label `redwatch.depends-on: db,cache`,
- links, and `network_mode: container:<name>`.

When a container is replaced, the ones that depend on it are restarted too. Containers that do not need each other are replaced one at a time, so the others stay up.

## Volumes

Named volumes and folders are untouched. Volumes without a name are kept as well, as Compose does. `--remove-volumes` gives the new container empty ones and deletes the old.

## Updating Redwatch itself

Redwatch updates its own container when that has a newer image. It cannot when it publishes a port, because the new instance could not take the port while the old one holds it, nor with `--run-once` or `--no-restart`.
