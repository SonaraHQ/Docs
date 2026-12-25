---
title: Spotify
description: "Set up Spotify in SonaraSrc: playlists made by Spotify, recommendations and lyrics included."
---

Spotify's public Web API no longer gives a music bot everything it needs: playlists made by Spotify (Daily Mix, Discover Weekly, Top 50, radios), recommendations and lyrics are blocked for newer apps. SonaraSrc therefore asks two places.

| What | Who answers | Setting |
|---|---|---|
| Tracks, albums, artist top tracks, `spsearch:` | Spotify Web API | `clientId`, `clientSecret` |
| Playlists, also those made by Spotify | Sonara-API | `resolvePlaylistUrl`. Without it, playlists made by users still load through the Web API. |
| Recommendations, `sprec:` | Sonara-API | `resolvePlaylistUrl` |
| Album and artist mixes | Spotify's inspired-by mix | `anonymousTokenUrl` |
| [Lyrics](/sonarasrc/lyrics) | Sonara-API | `resolvePlaylistUrl`, and `SPOTIFY_SP_DC` on that server |

The audio comes from your [providers](/sonarasrc/mirroring). The short links that Spotify shares, `open.spotify.com/s/...` and `spotify.link/...`, load too.

## 1. Create a Spotify app

Create an app in the [Spotify developer dashboard](https://developer.spotify.com/dashboard). Copy its client ID and its secret.

## 2. Host Sonara-API

Follow [Install Sonara-API](/sonara-api/install). There is no public instance.

:::note[Important]
Leave its `API_KEY` unset. SonaraSrc sends no key, so its requests would get a `401`. Run Sonara-API on the same machine or private network as your server, or behind a reverse proxy that asks for a login.
:::

## 3. Connect the two

```yaml title="application.yml"
plugins:
  sonara:
    sources:
      spotify: true
    spotify:
      clientId: "your client id"
      clientSecret: "your client secret"
      resolvePlaylistUrl: "http://your-sonara-api-host:1500"
      anonymousTokenUrl: "http://your-sonara-api-host:1500/spotifytoken"
      countryCode: "US"
```

- `resolvePlaylistUrl` is the base URL. SonaraSrc adds `/playlist`, `/recommendations` and `/lyrics` itself.
- Without `clientId` and `clientSecret`, the Web API gets the anonymous token of `anonymousTokenUrl` instead.
- With a reverse proxy that asks for a login, write it in both URLs: `https://user:password@host`. SonaraSrc sends it as a header and keeps it out of the log.

## Recommendations

| Identifier | Result |
|---|---|
| `sprec:mix:track:<id>` | 20 tracks from Sonara-API, or Spotify's inspired-by mix when Sonara-API has none |
| `sprec:mix:album:<id>`, `sprec:mix:artist:<id>` | Spotify's inspired-by mix |
| `sprec:<track link or id>` | recommendations from Sonara-API |
