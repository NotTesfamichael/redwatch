# Troubleshooting

Start with `--log-level debug`. It says why each container was or was not updated.

## Nothing is updated

- **The tag never moves.** `nginx:1.27.3` stays what it is; `nginx:1.27` gets fixes. Redwatch follows the tag you run and never changes it.
- **It is filtered out.** Check names, `redwatch.enable` and the scope. The line `Checked 0 containers` means nothing matched.
- **It failed before.** The log says `this version did not run before, so it waits for the next one`.
- **The login is missing.** The log says `could not pull the image`. See [Private registries](/guide/registries).

## "Docker no longer has the image it runs"

Redwatch needs the old image to tell your settings from the image's own. If it was pruned, recreate the container once by hand.

## "could not reach Docker"

Check that the socket is mounted. Where the socket belongs to a group, or another user runs Docker, its path may differ:

```sh
-v $XDG_RUNTIME_DIR/docker.sock:/var/run/docker.sock
```

## The container is updated but Compose wants to recreate it

Compose compares against its own record. That is harmless: `docker compose up -d` recreates it once from the same image.

## Is it alive?

The image has a health check, and `docker ps` shows `healthy`. By hand:

```sh
docker exec redwatch /redwatch --health-check && echo fine
```
