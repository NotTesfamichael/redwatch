# Compiles on the builder's own CPU for either target, so no emulator has to run the compiler.
FROM --platform=$BUILDPLATFORM debian:trixie-slim AS build
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates clang curl git lld && rm -rf /var/lib/apt/lists/*
RUN curl -fsSL https://blood-lang.org/install.sh -o /tmp/install.sh && sh /tmp/install.sh --version 0.0.30
ENV PATH="/root/.blood/bin:${PATH}"
ARG TARGETARCH
# The target's C library, next to the builder's own.
RUN dpkg --add-architecture "$TARGETARCH" && apt-get update && \
    apt-get install -y --no-install-recommends "libc6-dev:$TARGETARCH" "libgcc-14-dev:$TARGETARCH" && rm -rf /var/lib/apt/lists/*
WORKDIR /src
COPY package.blood package.lock ./
COPY src ./src
# Blood's defaults need AVX2 or ARMv8.2, which small home servers and older Raspberry Pis lack.
RUN case "$TARGETARCH" in amd64) cpu=x86_64 ;; arm64) cpu=aarch64 ;; *) echo "no build for $TARGETARCH" >&2; exit 1 ;; esac; \
    BLOOD_CPU=generic blood build redwatch.main --target "$cpu-unknown-linux-gnu" -o /redwatch

# Unpacks the target's package without running anything from it.
FROM --platform=$BUILDPLATFORM debian:trixie-slim AS openssl
ARG TARGETARCH
WORKDIR /tmp
RUN dpkg --add-architecture "$TARGETARCH" && apt-get update && apt-get download "openssl:$TARGETARCH" && \
    dpkg-deb -x openssl_*.deb /openssl

# Brings glibc, the OpenSSL libraries, CA certificates and time zones, and nothing else.
FROM gcr.io/distroless/cc-debian13
LABEL org.opencontainers.image.title="redwatch" \
      org.opencontainers.image.licenses="Apache-2.0" \
      redwatch.instance="true"
# Carries Docker over TLS and email.
COPY --from=openssl /openssl/usr/bin/openssl /usr/bin/openssl
COPY --from=build /redwatch /redwatch
HEALTHCHECK --interval=60s --timeout=15s CMD ["/redwatch", "--health-check"]
ENTRYPOINT ["/redwatch"]
