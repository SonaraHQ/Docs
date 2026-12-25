---
title: Troubleshooting
description: "Fix the common SonaraSrc problems: a server that does not start, a missing source, playlists or tracks that do not load or play."
---

## The server does not start: "conflicting bean definition"

Another LavaSrc, PulseLink or older SonaraSrc jar is still in the `plugins/` folder. Delete it.

## A source is missing, or "missing source manager"

- Your settings must be under `plugins.sonara`. `plugins.lavasrc` and `plugins.pulselink` are ignored.
- The log must show `Registering <source> audio source manager...`. If not, the source is not enabled.

## Spotify playlists do not load

- `resolvePlaylistUrl` must be the base URL of your Sonara-API, without `/playlist`.
- Open `http://your-sonara-api-host:1500/health` from the machine of your server. It must answer.
- `API_KEY` must be unset on Sonara-API.

## Spotify lyrics are missing

Sonara-API needs `SPOTIFY_SP_DC`. Without it, its `/lyrics` route answers `503`. See [its settings](/sonara-api/settings#spotify-lyrics).

## Tracks load but do not play

They have no working mirror. Check the order of your [providers](/sonarasrc/mirroring), and keep a `%QUERY%` provider after the `%ISRC%` ones.

## YouTube does not play

Playback needs the [youtube-source plugin](https://github.com/lavalink-devs/youtube-source#plugin). The `youtube` source of SonaraSrc only searches and finds lyrics.

## Still stuck

Open an issue on [SonaraSrc](https://github.com/SonaraHQ/SonaraSrc/issues) with the log and the identifier you tried to load. Remove tokens, cookies and passwords first.
