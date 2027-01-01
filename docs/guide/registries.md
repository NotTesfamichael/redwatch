# Private registries

Redwatch needs its own login, because it runs apart from your shell. It looks in this order:

1. `REPO_USER` and `REPO_PASS`
2. The credential helper that Docker's `config.json` names
3. The login stored in `config.json`

## With Docker's config

```sh
docker run -d --name redwatch \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v ~/.docker/config.json:/config.json:ro \
  redwatch
```

On a desktop this file often holds no login, only the name of a helper that uses the system's keychain. Such a helper does not work in a container. Use one of the other ways there.

## With a user name

```sh
-e REPO_USER=me -e REPO_PASS=/run/secrets/registry -e REPO_REGISTRY=ghcr.io
```

`REPO_PASS` may be the password or a file that holds it. Without `REPO_REGISTRY` this login goes to every registry you use, so set it.

## With a credential helper

Name the helper in `config.json`, and mount it along with the config:

```json
{ "credHelpers": { "123456789.dkr.ecr.eu-west-1.amazonaws.com": "ecr-login" } }
```

```sh
-v /usr/local/bin/docker-credential-ecr-login:/usr/bin/docker-credential-ecr-login:ro
```

The image has no shell, so the helper must be a program that runs by itself.

## Registries without TLS 1.3

Redwatch cannot ask these for a digest. Docker then pulls from them at every check, which works and costs a little traffic. So does a registry without HTTPS.
