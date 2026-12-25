---
title: Install Sonara-API
description: "Host Sonara-API, the server that reads Spotify playlists, recommendations and lyrics for SonaraSrc."
---

Sonara-API is a small server that reads Spotify playlists, albums, artists, searches, recommendations and lyrics. [SonaraSrc](/sonarasrc/spotify) uses it for what Spotify's public Web API blocks. It needs no Spotify developer account: it loads Spotify like its web player does, with a token from a headless Chromium.

You host it yourself. There is no public instance.

:::note
For educational purposes only. Using it is your responsibility under Spotify's terms of use.
:::

## With Docker

Create an empty file named `.env`. Every [setting](/sonara-api/settings) is optional. Then:

```bash
docker run -d --name sonara-api -p 1500:1500 --env-file .env -v sonara-cache:/app/cache ghcr.io/sonarahq/sonara-api:latest
```

The image runs on `amd64` and `arm64`, with Chromium inside. There is also a [`compose.yaml`](https://github.com/SonaraHQ/Sonara-API/blob/main/compose.yaml).

## With Node.js

You need Node.js 24 or newer.

```bash
git clone https://github.com/SonaraHQ/Sonara-API.git
cd Sonara-API
corepack enable
pnpm install
pnpm install:browser
cp .env.example .env
pnpm build
pnpm start:prod
```

`pnpm install:browser` downloads Chromium. On Linux it needs system libraries: if no token arrives on a fresh server, run `npx playwright install-deps chromium` as root.

To keep it running, use PM2: `pm2 start ecosystem.config.cjs`.

## Check that it runs

```bash
curl http://localhost:1500/health
```

It answers with the state of its tokens.

## Update

With Docker, pull the image and create the container again. With Compose: `docker compose pull && docker compose up -d`.

With Node.js:

```bash
git pull
pnpm install --frozen-lockfile
pnpm install:browser
pnpm build
pm2 restart Sonara-API
```

Do not skip `pnpm install:browser`. A new Playwright version needs its own Chromium, and without it the server gets no token.
