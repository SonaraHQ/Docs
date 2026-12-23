# SonaLink

SonaLink is a standalone server that sends audio to Discord, so the audio never passes through your bot. It is a fork of [Lavalink](https://github.com/lavalink-devs/Lavalink), built on [SonaPlayer](sonaplayer.md) and [Koe](https://github.com/KyokoBot/koe).

Inside, it is still Lavalink: same v4 REST and WebSocket API, same plugin API. The [Lavalink documentation](https://lavalink.dev) applies, mainly:

- [every server setting](https://lavalink.dev/configuration/)
- [the API](https://lavalink.dev/api/)
- [clients](https://lavalink.dev/clients) and [plugins](https://lavalink.dev/plugins)

[Get started](get-started.md) shows how to run it.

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

## Changes from Lavalink

SonaLink includes the fixes and features of Lavalink 4.3.0.

- Pauses, skips and gaps between tracks no longer build up delay in Discord clients, which then sped playback up to catch up.
- Discord gets the speaking stop signal again. `lavalink.server.sendSpeakingStop` controls it, on by default.
- It uses [SonaPlayer](sonaplayer.md) instead of Lavaplayer. Plugins built against Lavaplayer keep working.
- It starts when a plugin repository is unreachable, and keeps the installed plugin until the new version is downloaded.
- It runs on Java 25, Spring Boot 4.2 and Kotlin 2.5.
- The built-in YouTube source and the deprecated player update fields are gone. See [Move from Lavalink](from-lavalink.md#the-server).

The [changelog](https://github.com/SonaraHQ/SonaLink/blob/master/CHANGELOG.md) covers each release.
