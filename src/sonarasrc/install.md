# Install SonaraSrc

SonaraSrc is a plugin for [SonaLink](../sonalink.md) and any other Lavalink 4 server. It finds tracks on 16 music services. Some it plays directly, others it plays through a [mirror](mirroring.md) such as a YouTube search.

It is a fork of [PulseLink](https://github.com/ItzRandom23/PulseLink), which is based on [LavaSrc](https://github.com/topi314/LavaSrc).

## Add the plugin

In the `application.yml` of your server:

```yaml
lavalink:
  plugins:
    - dependency: "com.github.SonaraHQ:SonaraSrc:1.3.2"
      repository: "https://jitpack.io"
```

Or download `sonarasrc-plugin-VERSION.jar` from the [latest release](https://github.com/SonaraHQ/SonaraSrc/releases/latest) into the `plugins/` folder. Use one way, not both, or the server loads it twice.

> [!IMPORTANT]
> Do not load SonaraSrc together with LavaSrc or PulseLink. They register the same sources, and the server fails to start. Also delete their old jars from `plugins/`.

## Configure it

Every setting is under `plugins.sonara`, at the root of the file:

```yaml
plugins:
  sonara:
    providers:
      - "dzisrc:%ISRC%"
      - "scsearch:%QUERY%"
    sources:
      deezer: true
      soundcloud: true
```

- `sources` turns services on. All of them, and what each one needs, are in [Sources](sources.md).
- `providers` says where to find the audio of tracks that cannot be played directly. See [Mirroring](mirroring.md).

The [example configuration](https://github.com/SonaraHQ/SonaraSrc/blob/main/application.example.yml) holds every setting with a comment.

## Check that it runs

Start the server. The log shows `Loading SonaraSrc plugin...` and a `Registering ... audio source manager...` line for each source you enabled. If not, see [Troubleshooting](troubleshooting.md).

## Test a change before its release

Set the version to `dev-SNAPSHOT` to get the latest build of the `dev` branch at every start. To stay on one build, use a short commit hash as the version. JitPack needs a few minutes to notice a push.
