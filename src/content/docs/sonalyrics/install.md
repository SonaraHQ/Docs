---
title: Install SonaLyrics
description: "Add SonaLyrics to SonaLink or Lavalink to serve lyrics to your bot, whole or live line by line."
---

SonaLyrics is a plugin that serves lyrics to your bot, whole or live line by line. It is a fork of [LavaLyrics](https://github.com/topi314/LavaLyrics) and replaces it: same plugin name (`lavalyrics-plugin`), same settings, same API.

It has no lyrics of its own. Another plugin brings the sources, such as [SonaraSrc](/sonarasrc/lyrics).

## Add the plugin

It needs SonaLink, or Lavalink 4.0.8 or newer. In `application.yml`:

```yaml title="application.yml"
lavalink:
  plugins:
    - dependency: "com.github.SonaraHQ.SonaLyrics:lavalyrics-plugin:1.1.0"
      repository: "https://jitpack.io"
```

:::note[Important]
Do not install LavaLyrics next to it.
:::

## Choose the order

```yaml title="application.yml"
plugins:
  lavalyrics:
    sources:
      - spotify
      - deezer
      - lrclib
```

The first source is asked first. The names come from the plugin that brings the sources: [those of SonaraSrc](/sonarasrc/lyrics).

## Changes from LavaLyrics

- When a source fails, the next one is asked. The lookup only fails when every source failed.
- Live lyrics report `LyricsNotFoundEvent` when every source failed, instead of nothing.
- A live lyrics subscription ends with its player, and survives a session resume.
- Each line is sent once, also after subscribing twice.
- On SonaLink, live lyrics follow a seek backwards. On Lavalink, they pick up again once the track reaches the old position.
- A guild ID that is not a number gets a `400`, and an unknown session a `404`.

With LavaSrc installed, the first change may not apply: LavaSrc brings its own older copy of that code.

The [changelog](https://github.com/SonaraHQ/SonaLyrics/blob/master/CHANGELOG.md) covers each release.

## Without Lavalink

For a JVM bot on Lavaplayer or SonaPlayer:

```kotlin
repositories {
    mavenCentral()
    maven("https://jitpack.io")
}

dependencies {
    implementation("com.github.SonaraHQ.SonaLyrics:lavalyrics:1.1.0")
}
```

When another library brings LavaLyrics, swap it so that only SonaLyrics is on the classpath:

```kotlin
configurations.all {
    resolutionStrategy.dependencySubstitution {
        val version = "1.1.0"
        substitute(module("com.github.topi314.lavalyrics:lavalyrics")).using(module("com.github.SonaraHQ.SonaLyrics:lavalyrics:$version"))
        substitute(module("com.github.topi314.lavalyrics:lavalyrics-plugin-api")).using(module("com.github.SonaraHQ.SonaLyrics:lavalyrics-plugin-api:$version"))
    }
}
```

Then register your sources and load the lyrics of a track:

```java
var lyricsManager = new LyricsManager();
lyricsManager.registerLyricsManager(source);

var lyrics = lyricsManager.loadLyrics(track, skipTrackSource);
```
