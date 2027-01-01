# Quickstart

You need Docker. Redwatch has no published image yet, so you build it from its repository. That takes a few minutes, once.

```sh
docker build -t redwatch https://github.com/NotTesfamichael/redwatch.git
```

## See what it would change

This checks every running container, tells you which have a newer image, and changes nothing.

```sh
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \
  redwatch --run-once --monitor-only
```

A line such as `Skipping ...: could not pull the image` for Redwatch itself is expected. It checks its own container too, and an image you built yourself is in no registry. The same goes for your other home-made images. Add `--label redwatch.enable=false` to such a container to leave it out.

## Let it run

```sh
docker run -d --name redwatch --restart unless-stopped \
  -v /var/run/docker.sock:/var/run/docker.sock \
  redwatch --cleanup --interval 6h
```

It checks every six hours and removes old images after an update. Without `--interval` it checks once a day.

The same with Compose:

```yaml
services:
  redwatch:
    build: https://github.com/NotTesfamichael/redwatch.git
    restart: unless-stopped
    command: --cleanup --interval 6h
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
```

::: warning Access to the Docker socket is as good as root
Whoever controls this socket controls the machine. Give it to nothing you do not trust, Redwatch included.
:::

## Start small

Redwatch is new. Begin with one container you can afford to lose, by naming it at the end:

```sh
docker run -d --name redwatch --restart unless-stopped \
  -v /var/run/docker.sock:/var/run/docker.sock \
  redwatch --interval 6h my-container
```

## Next

- [How an update works](/guide/updates), and what happens when one fails
- [Choose containers](/guide/containers) by name, label or scope
- [Get a message](/notifications/) when something was updated
