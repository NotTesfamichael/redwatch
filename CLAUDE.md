# Redwatch

Keeps running Docker containers on the newest version of their image, and puts the old container back
when an update fails. Written in Blood. `README.md` is the front page and `docs/` the user's guide;
keep both in step with every change to options, labels or behaviour.

## Commands

Needs Blood 0.0.30 (`~/.blood/bin` on `PATH`).

```sh
blood check                                     # types and ownership
blood lint
blood test                                      # all tests; -k NAME for some
blood build redwatch.main -o build/redwatch
(cd docs && npm run options)                    # after changing an option: rewrites its reference page
(cd docs && npm run dev)                        # the documentation site (VitePress)
docker build --platform linux/amd64 -t redwatch .   # or linux/arm64; cross-compiles, needs BuildKit
```

Run check, lint and test before calling a change done. Accepted lint advice: `bool_param_flag` in
`container.blood`.

## How it fits together

- `main.blood` reads the options and runs the schedule loop and the HTTP API on one thread, so
  sessions never overlap.
- `session.blood` is one pass: load, find newer images, swap, settle, roll back. `recover` finishes
  or undoes a swap that was cut short.
- Side effects go through services with a live layer and a test layer: `Docker`, `Registry`,
  `Keychain`, `Mailer`, `Watch`. `fake_docker_tests.blood` is the engine in memory.
- `tls_pipe.blood` runs `openssl` for Docker over TLS and for email, because Blood's TLS is 1.3 only
  and has no client certificates.

## Rules to keep

- A swap renames the old container to `<name>-redwatch-old-<short id>`, and removes it only after the
  new one has settled. Every failure path must put the old one back.
- Container settings stay raw JSON, so fields this code does not know survive an update.
- Labels, variables and metrics are called `redwatch` and nothing else. Watchtower is named only in the
  comparison, the move guide, the README and `NOTICE`, which credits it; keep that credit.
- Add a new on/off option to `SWITCHES` in `config.blood` and update the array length.
- The version is in `package.blood` and twice in `config.blood`.
- Secrets never reach the log: webhook addresses, tokens and passwords are stripped from errors.
- A password is never mailed without TLS unless the address says `encryption=None`.
- An option that cannot be honoured stops the start or logs a warning; it is never ignored silently.
- On containerd image stores an untagged image is forgotten, so `hold_image` tags the running one
  before a pull.
- The image is built with `BLOOD_CPU=generic`. The defaults need AVX2 or ARMv8.2, which small servers
  and the Raspberry Pi 4 lack.

## Blood notes

The language is pre-1.0. Look names up with `blood show NAME` and `blood map --sig 'std.sys.*'`
instead of guessing, and read `blood guide traps`.

- Arguments are positional. A string option needs a default, or it becomes mandatory.
- `match` and `is` cannot change what they look at; use struct fields for values that change.
- `let r: Result<T, E> = try f()` takes one failure type; `Option<T>` drops several.
- Clone text taken from slices and loops before keeping it.
- Linear values such as sockets must be closed on every path, failures included.
- Each HTTP route needs its own ID, also for two methods on one path.

## Trying it on a real Docker

Use a scope and labels of your own (`--scope NAME`) and never `--include-stopped` without one, so
other containers on the machine stay untouched. Clean up by exact name or ID.
