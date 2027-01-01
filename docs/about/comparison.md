# Redwatch and Watchtower

Watchtower made this kind of tool popular. Its authors have archived it, and its last image is from November 2023. A [fork by Nicholas Fedor](https://watchtower.nickfedor.com/latest/) is actively maintained and does far more than the original. Redwatch is a new program with the same purpose.

## Which one to use

- **The maintained fork**, if you want something proven, or need its extra features. It is the safe choice today.
- **Redwatch**, if you want a version that crashes after its start to be undone, prefer a small program, and accept early software.
- **The original** has no reason left for a new setup.

## When an update goes wrong

| | Watchtower | Maintained fork | Redwatch |
|---|---|---|---|
| The new container cannot be created or started | The old one is already deleted | The old one is restored | The old one is restored |
| It starts, then crashes at once | Stays broken | Stays on the new image | The old one is restored |
| Its health check fails at once | Stays | Stays, with a warning in a rolling restart | The old one is restored |
| The updater is killed halfway | Not repaired | Repaired at the next session | Repaired at the next start |

"At once" means within `--settle-time`, which is five seconds unless you change it.

## Features

| | Watchtower | Maintained fork | Redwatch |
|---|---|---|---|
| Maintained | No | Yes | Yes, and new |
| Published image | Yes | Yes | Not yet |
| Order from Compose `depends_on` | No | Yes | Yes |
| Wait before using a new image | No | Yes | Yes |
| Volumes without a name | Replaced by empty ones | Replaced by empty ones | Kept |
| Registry certificates when asking for a digest | Not checked | Checked, can be switched off | Checked, always |
| Registries without TLS 1.3 | Yes | Yes | Pulls each time instead |
| Image signatures, Git monitoring, schedules per container, disk usage | No | Yes | No |
| Notification services | Many | Many | Eleven |
| Templates | All of Go's | All of Go's | Most of Go's |

## Size

| | Watchtower | Maintained fork | Redwatch |
|---|---|---|---|
| Language | Go | Go | Blood |
| Lines of code, without tests | 5,800 | 73,600 | 3,800 |
| Image, unpacked | 21.5 MB | 90.6 MB | 62.8 MB |
| Image, to download | 5.2 MB | 23.3 MB | 13.8 MB |
| Memory while watching three containers | about 8 MB | about 16 MB | about 4 MB |

Redwatch's image is larger than the original's because it includes `openssl`, for email and for Docker over TLS, and the system libraries that needs.

::: details How this was measured
On 1 January 2027, with Watchtower's `latest` image, version 1.27.0 of the fork and Redwatch 0.2.0. ARM images, Docker in a Linux virtual machine on a Mac. Memory is what `docker stats` showed after 100 seconds with three `busybox` containers, `--monitor-only` and a check planned every eight seconds. The registry answered slowly, so Watchtower and Redwatch finished two checks in that time and the fork twelve. One machine and one run: take it as a rough size, not a benchmark. Behaviour comes from reading each project's source and documentation.
:::

Something wrong or out of date here? [Please say so](https://github.com/NotTesfamichael/redwatch/issues).

## Thanks

The idea, the option names and the notification addresses come from Watchtower and its contributors. Several ideas, such as the cooldown, come from the fork. Redwatch contains none of their code, and neither project is connected to it.
