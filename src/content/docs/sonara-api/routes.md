---
title: Sonara-API routes
description: "Every route of Sonara-API, for Spotify playlists, albums, artists, searches, recommendations and lyrics."
---

| Route | Answer |
|---|---|
| `GET /playlist/:id` | playlist with all its tracks, up to 10,000 |
| `GET /playlist/full/:id` | the same, with the ISRC of every track |
| `GET /album/:id` | album with all its tracks |
| `GET /artist/top-tracks/:id` | `{ tracks }`, the top tracks of an artist |
| `GET /search?q=&limit=10&offset=0` | `{ tracks }`, `limit` from 1 to 50 |
| `GET /recommendations/:id?limit=5` | `{ seeds, tracks }` for a track, `limit` from 1 to 100 |
| `GET /recommendations/full/:id?limit=5` | the same, with the ISRC of every track |
| `GET /lyrics/:id` | `{ lyrics }`, synced when Spotify has them. Needs `SPOTIFY_SP_DC`. |
| `GET /canvas/:id` | `{ canvas }`, the short looping video of a track. Needs `SPOTIFY_SP_DC` and `CANVAS_ENABLED`. |
| `GET /spotifytoken` | anonymous access token |
| `GET /clienttoken` | Spotify client token |
| `GET /health` | state of the tokens. Calls nothing outside, so you can poll it. |
| `GET /metrics` | Prometheus metrics. Needs `METRICS_ENABLED`. |
| `GET /` | version and list of routes |

Playlists, albums and tracks have the format of the [Spotify Web API](https://developer.spotify.com/documentation/web-api). The `/full` routes leave `popularity` and `available_markets` empty, and need no Spotify app.

Instead of an id, every `:id` route also takes `?url=` with an open.spotify.com link or a `spotify:` URI.

## Key

With `API_KEY` set, send it in one of these ways:

- `Authorization: Bearer <key>`
- `X-API-Key: <key>`
- `?key=<key>`

## Errors

An error is `{ "error": "<message>" }`.

| Status | Meaning |
|---|---|
| `400` | bad input |
| `404` | unknown id |
| `429` | rate limit of Spotify |
| `502`, `504` | Spotify failed |
| `503` | token or account not available |

## Cache

Playlist, album, top tracks, search and recommendation answers carry an `ETag`. Send it back in `If-None-Match`, and an answer that did not change is a `304`.

## With LavaSrc

LavaSrc can take its anonymous token from here:

```yaml title="application.yml"
plugins:
  lavasrc:
    spotify:
      preferAnonymousToken: true
      customTokenEndpoint: "http://localhost:1500/spotifytoken"
```

## Metrics

| Series | Labels |
|---|---|
| `sonara_http_requests_total`, `sonara_http_request_duration_seconds_total` | `method`, `route`, `status` |
| `sonara_cache_requests_total` | `cache`, `result` (`memory`, `disk` or `miss`) |
| `sonara_upstream_responses_total` | `call`, `status` (HTTP code, `timeout` or `error`) |
| `sonara_token_ready` | `token` (`access`, `client`, `account`) |
| `sonara_cache_memory_bytes`, `process_resident_memory_bytes`, `process_uptime_seconds` | none |

Average time of a route:

```txt
rate(sonara_http_request_duration_seconds_total[5m]) / rate(sonara_http_requests_total[5m])
```
