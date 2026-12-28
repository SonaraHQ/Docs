---
title: Move from Lavalink
description: "Replace a Lavalink server and its LavaSrc, PulseLink or LavaLyrics plugins with SonaLink, without changing your bot."
---

Your bot, its Lavalink client and your plugins stay as they are, with [one check](#the-server) if you use speed filters. You replace the server, and the plugins that SonaraHQ has a fork of.

## The server

1. Install Java 25, or use the Docker image `ghcr.io/sonarahq/sonalink:1`.
2. Replace `Lavalink.jar` with `SonaLink.jar`, next to the same `application.yml`. See [SonaLink](/sonalink).

One thing to check in your client: with a timescale filter, SonaLink reports the right position and Lavalink doesn't. A client that corrects it by itself must stop, or it counts the speed twice.

Two things that Lavalink still had are gone:

- The built-in YouTube source. Use the [youtube-source plugin](https://github.com/lavalink-devs/youtube-source#plugin).
- The deprecated `encodedTrack` and `identifier` fields at the top level of a player update. Clients must send `track`.

## The plugins

| You have | Replace it with | Settings |
|---|---|---|
| LavaSrc or PulseLink | [SonaraSrc](/sonarasrc/install) | Move them to `plugins.sonara`. SonaraSrc ignores `plugins.lavasrc` and `plugins.pulselink`. |
| LavaLyrics | [SonaLyrics](/sonalyrics/install) | Keep `plugins.lavalyrics` as it is. |

:::note[Important]
Delete the old jars from the `plugins/` folder. The server loads every jar in it, and two plugins with the same sources stop it from starting.
:::

Coming from LavaSrc, compare your settings with the [example configuration](https://github.com/SonaraHQ/SonaraSrc/blob/main/application.example.yml): Spotify playlists, recommendations and lyrics go through [Sonara-API](/sonarasrc/spotify) here.

## Keep Lavalink

SonaraSrc runs on Lavalink 4 and SonaLyrics on Lavalink 4.0.8 or newer, with the same steps. What you miss without SonaLink is on its page: [what it changes](/sonalink#changes-from-lavalink).
