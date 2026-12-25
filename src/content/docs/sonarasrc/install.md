---
title: Install SonaraSrc
description: "Add SonaraSrc to SonaLink or Lavalink 4 to find tracks on 16 music services."
---

SonaraSrc is a plugin for [SonaLink](/sonalink) and any other Lavalink 4 server. It finds tracks on 16 music services. Some it plays directly, others it plays through a [mirror](/sonarasrc/mirroring) such as a YouTube search.

It is a fork of [PulseLink](https://github.com/ItzRandom23/PulseLink), which is based on [LavaSrc](https://github.com/topi314/LavaSrc).

## Add the plugin

In the `application.yml` of your server:

```yaml title="application.yml"
lavalink:
  plugins:
    - dependency: "com.github.SonaraHQ:SonaraSrc:1.5.0"
      repository: "https://jitpack.io"
```

Or download `sonarasrc-plugin-VERSION.jar` from the [latest release](https://github.com/SonaraHQ/SonaraSrc/releases/latest) into the `plugins/` folder. Use one way, not both, or the server loads it twice.

:::note[Important]
Do not load SonaraSrc together with LavaSrc or PulseLink. They register the same sources, and the server fails to start. Also delete their old jars from `plugins/`.
:::

## Configure it

Every setting is under `plugins.sonara`, at the root of the file:

```yaml title="application.yml"
plugins:
  sonara:
    providers:
      - "dzisrc:%ISRC%"
      - "scsearch:%QUERY%"
    sources:
      deezer: true
      soundcloud: true
```

- `sources` turns services on. All of them, and what each one needs, are in [Sources](/sonarasrc/sources).
- `providers` says where to find the audio of tracks that cannot be played directly. See [Mirroring](/sonarasrc/mirroring).

The [example configuration](https://github.com/SonaraHQ/SonaraSrc/blob/main/application.example.yml) holds every setting with a comment.

## Check that it runs

Start the server. The log shows `Loading SonaraSrc plugin...` and a `Registering ... audio source manager...` line for each source you enabled. If not, see [Troubleshooting](/sonarasrc/troubleshooting).

## Test a change before its release

Set the version to `dev-SNAPSHOT` to get the latest build of the `dev` branch at every start. To stay on one build, use a short commit hash as the version. JitPack needs a few minutes to notice a push.
