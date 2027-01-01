# Email

```sh
redwatch --notification-url \
  "smtp://user:password@mail.example:587/?from=redwatch@example.org&to=me@example.org,you@example.org"
```

Write special characters in the password as in any address: `%40` for `@`, `%3A` for `:`.

The same with separate options, which suits a password kept in a file:

```yaml
environment:
  REDWATCH_NOTIFICATIONS: email
  REDWATCH_NOTIFICATION_EMAIL_SERVER: mail.example
  REDWATCH_NOTIFICATION_EMAIL_SERVER_PORT: "587"
  REDWATCH_NOTIFICATION_EMAIL_SERVER_USER: user
  REDWATCH_NOTIFICATION_EMAIL_SERVER_PASSWORD: /run/secrets/mail
  REDWATCH_NOTIFICATION_EMAIL_FROM: redwatch@example.org
  REDWATCH_NOTIFICATION_EMAIL_TO: me@example.org
```

## Encryption

Redwatch encrypts when the server offers it, and always on port 465. It never sends a password over a connection without TLS.

| In the address | Effect |
|---|---|
| nothing | Encrypt when offered. With a password, encrypt or fail |
| `encryption=ExplicitTLS` | STARTTLS or fail |
| `encryption=ImplicitTLS` | TLS from the first byte, on any port |
| `encryption=None` | Never encrypt, even with a password |

The server's certificate is checked. A mail server in your own network with a certificate it signed itself needs `encryption=None`.

Logins use a user name and password. Services that only accept OAuth 2 need an app password.
