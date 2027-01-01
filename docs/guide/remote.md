# Remote Docker over TLS

```sh
docker run -d --name redwatch -v /path/to/certs:/certs:ro \
  redwatch --host tcp://host.example:2376 --tlsverify
```

The folder holds the files that Docker's own guide has you make:

| File | What it is |
|---|---|
| `ca.pem` | The authority that signed the server's certificate. Always needed |
| `cert.pem`, `key.pem` | Your client certificate, when the server asks for one |

Use `--cert-path` for another folder. Both the certificate and the host name are always checked.

## Through a socket proxy

A proxy that lets only some requests through keeps the full socket away from Redwatch:

```sh
redwatch --host tcp://socket-proxy:2375
```

It has to allow containers, images and networks, including `POST` and `DELETE`, and `exec` if you use [hooks](/guide/hooks). `tcp://` without `--tlsverify` is not encrypted, so keep it on a private network.
