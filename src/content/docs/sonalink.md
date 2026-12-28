---
title: SonaLink
description: "Install SonaLink, the audio server for Discord music bots that keeps the Lavalink v4 API and its plugins."
---

SonaLink is a standalone server that sends audio to Discord, so the audio never passes through your bot. It is a fork of [Lavalink](https://github.com/lavalink-devs/Lavalink), built on [SonaPlayer](/sonaplayer) and [Koe](https://github.com/KyokoBot/koe).

Inside, it is still Lavalink: same v4 REST and WebSocket API, same plugin API. The [Lavalink documentation](https://lavalink.dev) applies, mainly:

- [the server settings](https://lavalink.dev/configuration/), plus [three of our own](#settings)
- [the API](https://lavalink.dev/api/)
- [clients](https://lavalink.dev/clients) and [plugins](https://lavalink.dev/plugins)

[Get started](/get-started) shows how to run it.

## Requirements

Java 25 or newer, or Docker. Linux on AMD64 with OpenJDK or Zulu is the supported platform. Others work too, on a best-effort basis: the [hardware table](https://github.com/SonaraHQ/SonaLink#hardware-support) lists them.

## Docker images

The images are at `ghcr.io/sonarahq/sonalink`, for `amd64` and `arm64`.

| Tag | What you get |
|---|---|
| `1` | the latest release of version 1 |
| `1-alpine`, `1-distroless` | the same on a smaller base |
| `latest` | the latest release |
| `test` | the latest push to the `dev` branch, to try a fix before its release |

## Settings

The [example configuration](https://github.com/SonaraHQ/SonaLink/blob/master/LavalinkServer/application.yml.example) has every setting with a comment. Three of them, under `lavalink.server`, only exist in SonaLink:

| Setting | Default | Role |
|---|---|---|
| `opusBitrateKbps` | `128` | bitrate of the audio sent to Discord, from 6 to 510. Opus tracks played without filters or volume changes keep their own. |
| `sendSpeakingStop` | `true` | tells Discord when playback stops. Without it, clients can speed up the audio after a pause or a skip. |
| `websocketSendTimeoutMs` | `10000` | closes the connection of a client that takes longer than this to receive a message. `0` never closes it. With resuming enabled, the client gets the messages it missed when it comes back. |

## Changes from Lavalink

SonaLink includes the fixes and features of Lavalink 4.3.0.

- Pauses, skips and gaps between tracks no longer build up delay in Discord clients, which then sped playback up to catch up.
- Discord gets the speaking stop signal again. `lavalink.server.sendSpeakingStop` controls it, on by default.
- The position follows the track with a timescale filter, like nightcore or slowmo.
- A filter change is heard after about half a second, where Lavalink plays the 5 seconds already buffered first.
- Audio packets lost on the way to Discord are sent again when Discord asks for them. The Prometheus metric `lavalink_voice_packets_resent_total` counts them.
- The request log hides voice tokens, the tokens of youtube-source and the settings sent to SonaraSrc.
- It uses [SonaPlayer](/sonaplayer) instead of Lavaplayer. Plugins built against Lavaplayer keep working.
- It starts when a plugin repository is unreachable, and keeps the installed plugin until the new version is downloaded.
- The Prometheus metric `lavalink_tracks_played_total` has no label for the guild, because each guild would add a series.
- It runs on Java 25, Spring Boot 4.2 and Kotlin 2.5.
- The built-in YouTube source and the deprecated player update fields are gone. See [Move from Lavalink](/from-lavalink#the-server).

The [changelog](https://github.com/SonaraHQ/SonaLink/blob/master/CHANGELOG.md) covers each release.
