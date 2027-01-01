# Written in Blood

[Blood](https://blood-lang.org) is a general-purpose language that compiles to native code and WebAssembly. It is open source under the MIT licence and made by Anomaly. Redwatch is written in it from the first line to the last.

## What it looks like

This is how Redwatch decides whether a container is watched under a scope:

```rust
pub fn Container.scope_name(c: Container) -> str {
    let s = c.label("scope") ?? ""
    if s.is_empty() { "none" } else { s }
}
```

And this is how it stops one:

```rust
priv fn stop(c: Container, o: Options) needs { Docker } fails { DockerError } {
    Docker.stop(c.id, c.label("stop-signal") ?? "", o.stop_timeout_s)?
}
```

The second line of types is the interesting part. `needs { Docker }` says this function talks to Docker, and `fails { DockerError }` says how it can go wrong. Leave either out and it does not compile.

## What that gives Redwatch

**Failures cannot be forgotten.** Each step of an update can fail, and each failure has to lead back to the old container. The compiler lists the ones that are not handled.

**Tests without Docker.** Because `Docker` is a service a function asks for, a test hands it another one. Redwatch's tests swap containers in an engine that exists only in memory, and make its steps fail on purpose.

**Nothing left open.** A network connection has to be closed on every path, including those where something failed. The compiler caught one such leak in Redwatch before it ever ran.

**Memory safety without a garbage collector.** Ownership is checked while compiling, with no lifetimes to write.

## What it costs

Blood is, in its own words, early pre-alpha, and will change without backward compatibility before version 1.0. For Redwatch that means:

- It builds with exactly one version, 0.0.30. Newer ones may need changes to the code.
- Blood's encryption has had no independent audit. Redwatch uses it to talk to registries and webhooks. Email, and Docker over TLS, run through `openssl`.
- It only speaks TLS 1.3, so a few registries cannot be asked for a digest.
- Few people know the language yet.

If these weigh more than the rest, [the maintained fork of Watchtower](/about/comparison) is written in Go.

## Learn it

Start at [blood-lang.org](https://blood-lang.org), or read `src/sorter.blood` in Redwatch: it is short, and does one thing.

Redwatch is an independent project, and not part of Blood.
