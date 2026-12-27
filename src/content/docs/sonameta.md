---
title: SonaMeta
description: "Get the same track on Spotify, Deezer and Apple Music with the SonaMeta API, and use it from SonaraSrc."
---

SonaMeta is a hosted API. It takes a Spotify, Deezer or Apple Music link, and returns one track with its links on all three. Tracks are matched by ISRC, the code of a recording.

Its [status page](https://meta.sonarahq.dev/) shows whether each source works.

## On your server

[SonaraSrc](/sonarasrc/install) can ask SonaMeta before its own sources. Links, playlists, albums, searches and recommendations of the three services then load without the Spotify Web API.

```yaml title="application.yml"
plugins:
  sonara:
    sources:
      spotify: true
      deezer: true
      applemusic: true
    sonameta:
      url: "https://meta.sonarahq.dev"
      key: ""
      sources: [ "spotify", "deezer", "applemusic" ]
```

- The sources you list must stay enabled under `plugins.sonara.sources`: they play the tracks SonaMeta finds.
- When SonaMeta finds nothing or cannot be reached, SonaraSrc loads the track itself, as before.
- If your own Spotify credentials work, take `spotify` out of the list to keep using them.
- Without `url`, SonaraSrc never contacts SonaMeta.

## From anywhere

```bash
curl "https://meta.sonarahq.dev/v1/resolve?url=https://www.deezer.com/track/3135556"
```

Every route is a `GET`. `{source}` is `spotify`, `deezer` or `applemusic`.

| Route | Answer |
|---|---|
| `/v1/resolve?url=` | the track, playlist or album behind a link |
| `/v1/tracks/{source}/{id}` | one track with its links on every source |
| `/v1/isrc/{isrc}` | the track behind an ISRC |
| `/v1/playlists/{source}/{id}` | a playlist and its tracks |
| `/v1/albums/{source}/{id}` | an album and its tracks |
| `/v1/recommendations/{source}/{id}` | up to 20 tracks to play after this one. `limit` from 1 to 20, `exclude` for ids already played, separated by commas. |
| `/v1/search?q=` | tracks matching a text. `source` is `deezer` by default. `limit` from 1 to 50, 20 by default, and at most 25 on Apple Music. |
| `/v4/loadtracks?identifier=` | a Lavalink load result for a link, a search (`spsearch:`, `dzsearch:`, `amsearch:`), an ISRC (`dzisrc:`) or recommendations (`sprec:mix:track:`, `dzrec:`) |
| `/status` | the status page as JSON |

## Limits

| Request | Limit |
|---|---|
| without a key | 60 per minute, for each IP |
| with a key | 120 per minute, shared by everything that uses it |

To get a key, sign in with Discord on [your page](https://meta.sonarahq.dev/account). You can ask for a higher limit there. Send the key as `Authorization: Bearer <key>`, or set it in `sonameta.key` for SonaraSrc.

`X-RateLimit-Remaining` says how many requests are left, and `X-RateLimit-Reset-After` in how many seconds they come back. Past the limit, the answer is `429` with a `Retry-After` header.
