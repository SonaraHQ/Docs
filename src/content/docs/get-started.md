---
title: Get started
description: "Start a SonaLink server with SonaraSrc and SonaLyrics, with Docker or Java 25, and check that it answers a search."
---

At the end of this page, you have a SonaLink server with SonaraSrc and SonaLyrics, and it answers a search.

You need [Docker](https://docs.docker.com/get-docker/), or Java 25.

## 1. Write the configuration

Create a folder with a file named `application.yml`:

```yaml title="application.yml"
server:
  port: 2333
  address: 0.0.0.0

lavalink:
  plugins:
    - dependency: "com.github.SonaraHQ:SonaraSrc:1.5.0"
      repository: "https://jitpack.io"
    - dependency: "com.github.SonaraHQ.SonaLyrics:lavalyrics-plugin:1.1.0"
      repository: "https://jitpack.io"
  server:
    password: "change-me"
    sources:
      soundcloud: false # SonaraSrc loads SoundCloud here. Never enable both.

plugins:
  lavalyrics:
    sources:
      - lrclib
  sonara:
    providers:
      - "scsearch:%QUERY%"
    sources:
      soundcloud: true
    lyrics-sources:
      lrcLib: true
```

Change the password. This configuration only uses SoundCloud and LRCLIB, which need no account.

:::note
`lavalink.plugins` lists what to install. `plugins`, at the root of the file, holds the settings of each plugin.
:::

## 2. Start the server

With Docker, from the folder of that file:

```bash
docker run -d --name sonalink -p 2333:2333 -v ./application.yml:/opt/Lavalink/application.yml ghcr.io/sonarahq/sonalink:1
```

`docker logs sonalink` shows its log.

Without Docker, download `SonaLink.jar` and `start.bat` or `start.sh` from the [latest release](https://github.com/SonaraHQ/SonaLink/releases/latest) into the same folder. Double-click `start.bat` on Windows, or run `sh start.sh` on Linux and macOS. On Alpine Linux, download `SonaLink-musl.jar` and rename it to `SonaLink.jar`.

The log must show `Loading SonaraSrc plugin...`, then a `Registering ... audio source manager...` line for each source.

## 3. Search for a track

```bash
curl -H "Authorization: change-me" "http://localhost:2333/v4/loadtracks?identifier=scsearch:lofi"
```

The answer holds `"loadType":"search"` and a list of tracks.

## 4. Connect your bot

Use any [Lavalink client](https://lavalink.dev/clients) with the host, the port `2333` and your password. SonaLink keeps Lavalink's API, so the client needs no change.

:::caution
Anyone who has the password can use your server. If your bot runs on another machine, choose a strong password and only open the port to that machine.
:::

## Next

- [Choose your sources](/sonarasrc/sources)
- [Set up Spotify](/sonarasrc/spotify)
- [Add more lyrics](/sonarasrc/lyrics)
- For YouTube, add the [youtube-source plugin](https://github.com/lavalink-devs/youtube-source#plugin). SonaLink has no YouTube source of its own.
