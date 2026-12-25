---
title: Lyrics sources
description: "Choose where SonaraSrc finds the lyrics that SonaLyrics serves to your bot."
---

SonaraSrc finds the lyrics, and [SonaLyrics](/sonalyrics/install) serves them to your bot. Install both.

```yaml title="application.yml"
plugins:
  lavalyrics:
    # The order in which the sources are asked
    sources:
      - spotify
      - deezer
      - lrclib
      - genius
      - youtube
  sonara:
    lyrics-sources:
      spotify: true
      deezer: true
      lrcLib: true
      genius: true
      youtube: true
```

:::note
A source has a name in each list, and they can differ: `lrclib` in the order, `lrcLib` in `lyrics-sources`.
:::

| Source | Name in the order | Synced | Needs |
|---|---|---|---|
| LRCLIB | `lrclib` | when available | nothing |
| Genius | `genius` | no | nothing |
| Spotify | `spotify` | for most songs | [Sonara-API](/sonarasrc/spotify) with `SPOTIFY_SP_DC`. Tracks of other sources are matched by ISRC, which needs `clientId` and `clientSecret`. |
| Deezer | `deezer` | for many songs | `deezer.arl` |
| YouTube Music | `youtube` | no | `sources.youtube: true` |
| Yandex Music | `yandexmusic` | depends | `yandexmusic.accessToken` |
| VK Music | `vkmusic` | depends | `vkmusic.userToken` |

LRCLIB and Genius search by title and artist. When a source fails, the next one is asked. A song that no source has lyrics for gets "no lyrics", not an error.

To read lyrics from your bot, see the [SonaLyrics API](/sonalyrics/api).
