# The pages are the same on every platform, so they are built once
FROM --platform=linux/amd64 alpine:latest@sha256:deacde40308b959536d03736c06b3d40e090189155a25fe244ec5c606cf9dc2e AS build
ADD --checksum=sha256:5222beabd3e37dc5be0d18ff99b79058469354db5c220153a1b92db5ba12be89 https://github.com/rust-lang/mdBook/releases/download/v0.5.4/mdbook-v0.5.4-x86_64-unknown-linux-musl.tar.gz /tmp/mdbook.tar.gz
RUN tar -xzf /tmp/mdbook.tar.gz -C /usr/local/bin
WORKDIR /docs
COPY book.toml ./
COPY theme theme
COPY src src
RUN mdbook build

FROM nginxinc/nginx-unprivileged:stable-alpine-slim@sha256:5d8bb9437d74a600ec5dbf90c035451c724dc33eac8d3a71078f6f8612c345f6
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /docs/book /usr/share/nginx/html
EXPOSE 8080
