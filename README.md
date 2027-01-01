<p align="center">
  <img src="assets/logo.svg" width="112" alt="">
</p>

<h1 align="center">Redwatch</h1>

<p align="center">
  Keeps your Docker containers on the newest image.<br>
  When a new version fails, it puts the old one back.
</p>

<p align="center"><a href="https://redwatch-five.vercel.app">Documentation</a></p>

Redwatch checks the registry for newer images, pulls them, and recreates your containers with the same
settings. The old container waits beside the new one until the new one has proved it can run.

> **Early software.** Version 0.2.0 is new, and [Blood](https://blood-lang.org), the language it is
> written in, is pre-alpha. Its encryption has had no independent audit. Try Redwatch with
> `--monitor-only`, or on containers you can afford to lose, before you trust it with others.

## Run it

There is no published image yet, so build it first:

```sh
docker build -t redwatch https://github.com/NotTesfamichael/redwatch.git
```

See what would change, without changing anything:

```sh
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock redwatch --run-once --monitor-only
```

Then let it check every six hours:

```sh
docker run -d --name redwatch --restart unless-stopped \
  -v /var/run/docker.sock:/var/run/docker.sock redwatch --cleanup --interval 6h
```

Access to the Docker socket is as good as root on the host. Give it to nothing you do not trust.

## Documentation

- [Quickstart](https://redwatch-five.vercel.app/guide/quickstart) and [how an update works](https://redwatch-five.vercel.app/guide/updates)
- [Choose containers](https://redwatch-five.vercel.app/guide/containers), [schedule](https://redwatch-five.vercel.app/guide/schedule),
  [private registries](https://redwatch-five.vercel.app/guide/registries), [remote Docker](https://redwatch-five.vercel.app/guide/remote),
  [hooks](https://redwatch-five.vercel.app/guide/hooks), [secrets](https://redwatch-five.vercel.app/guide/secrets)
- [Notifications](https://redwatch-five.vercel.app/notifications/): Discord, Slack, Teams, Telegram, email and more
- [Options](https://redwatch-five.vercel.app/reference/options), [labels](https://redwatch-five.vercel.app/reference/labels), [HTTP API](https://redwatch-five.vercel.app/reference/api)
- [Troubleshooting](https://redwatch-five.vercel.app/guide/troubleshooting)

## Compared with Watchtower

Watchtower made this kind of tool popular, and is no longer maintained. A
[fork](https://github.com/nicholas-fedor/watchtower) is, and does far more.

| | Watchtower | Maintained fork | Redwatch |
|---|---|---|---|
| Maintained | No | Yes | Yes, and new |
| The new container cannot start | The old one is already deleted | The old one is restored | The old one is restored |
| It starts, then crashes at once | Stays broken | Stays on the new image | The old one is restored |
| Volumes without a name | Replaced by empty ones | Replaced by empty ones | Kept |
| Image signatures, Git monitoring and more | No | Yes | No |
| Written in | Go | Go | Blood |

The fork is the safe choice today. [The full comparison](https://redwatch-five.vercel.app/about/comparison) has sizes and the
details, and [the move guide](https://redwatch-five.vercel.app/guide/migrate) lists what to rename.

## Written in Blood

[Blood](https://blood-lang.org) compiles to native code, and is memory-safe without a garbage collector.
Every function says which outside services it needs and how it can fail:

```rust
priv fn stop(c: Container, o: Options) needs { Docker } fails { DockerError } {
    Docker.stop(c.id, c.label("stop-signal") ?? "", o.stop_timeout_s)?
}
```

So no failed step can be forgotten, and the tests run whole updates against a Docker that exists only in
memory. [What Blood brings, and what it costs](https://redwatch-five.vercel.app/about/blood).

## Work on it

With Blood 0.0.30:

```sh
blood check && blood lint && blood test
blood build redwatch.main -o build/redwatch
```

Docker over TLS and email need `openssl` on the machine when you run it outside the image.

| File | Holds |
|---|---|
| `src/main.blood`, `config.blood` | Start-up, schedule loop, options |
| `src/session.blood` | One pass: find new images, swap, roll back, recover |
| `src/recreate.blood` | Turns a container's description into its replacement |
| `src/docker.blood`, `registry.blood` | Docker Engine and registry clients |
| `src/container.blood`, `filter.blood`, `sorter.blood` | Labels, selection, restart order |
| `src/keychain.blood` | Logins and credential helpers |
| `src/tls_pipe.blood` | TLS through `openssl`, for Docker and email |
| `src/notify.blood`, `mail.blood`, `template.blood` | Notifications, email, templates |
| `src/report.blood`, `api.blood` | Reports, HTTP API |

The tests run sessions against an engine in memory, `src/fake_docker_tests.blood`.

The documentation site is in `docs/`: `cd docs && npm install && npm run dev`.

## Licence

Apache 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE), which credits Watchtower. Redwatch is not
affiliated with Watchtower, Docker or Blood.
