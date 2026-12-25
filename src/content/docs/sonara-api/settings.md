---
title: Sonara-API settings
description: "The environment variables of Sonara-API, with their default values."
---

They go in `.env`, and all of them are optional. [`.env.example`](https://github.com/SonaraHQ/Sonara-API/blob/main/.env.example) has them with comments.

| Variable | Default | Role |
|---|---|---|
| `PORT` | `1500` | HTTP port |
| `API_KEY` | unset | asks for a key on every route except `/health`. Leave it unset for SonaraSrc, which sends none. |
| `RATE_LIMIT_PER_MINUTE` | `0` | requests per minute and per IP, `0` for no limit |
| `TRUST_PROXY` | `false` | reads the client's IP from the headers of a reverse proxy. Only turn it on behind one. |
| `SPOTIFY_SP_DC` | unset | cookie of a Spotify account, for `/lyrics` and `/canvas` |
| `CANVAS_ENABLED` | `false` | turns `/canvas` on |
| `METRICS_ENABLED` | `false` | turns `/metrics` on |
| `CACHE_DIR` | `cache` | folder of the disk cache |
| `CACHE_MEMORY_MAX_MB` | `200` | size of the memory cache |
| `CACHE_MEMORY_TTL_HOURS` | `12` | how long an answer stays in memory |
| `CACHE_DISK_TTL_HOURS` | `24` | how long it stays on disk, `0` for always |
| `BROWSER_PATH` | unset | Chromium to use instead of the one from `pnpm install:browser` |
| `SPOTIFY_*_HASH` | built in | see [below](#query-hashes) |

## Spotify lyrics

Spotify only gives lyrics to a signed-in account:

1. Sign in on [open.spotify.com](https://open.spotify.com) with a separate account, not your own.
2. Open the browser's developer tools, then Application, then Cookies.
3. Copy the value of `sp_dc` into `SPOTIFY_SP_DC`.

A free account works, but Spotify may limit how many lyrics it reads per month.

:::caution
This cookie opens the account. Never share it or commit it.
:::

## Query hashes

Spotify's web player names each of its queries with a hash, and Sonara-API has to send the current one. When Spotify changes a hash, the server reads the new one from the web player and tries again, at most once every 10 minutes. Only set a `SPOTIFY_*_HASH` variable when that fails and a route keeps answering `502`.
