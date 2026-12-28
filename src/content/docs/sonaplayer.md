---
title: SonaPlayer
description: "Use SonaPlayer, a fork of Lavaplayer with extra fixes, in a JVM bot or a plugin."
---

SonaPlayer is the library that loads and decodes the audio inside [SonaLink](/sonalink). It is a fork of [Lavaplayer](https://github.com/lavalink-devs/lavaplayer) with fixes that are still waiting upstream.

**You run SonaLink?** You already have it. This page is for JVM bots that use Lavaplayer directly, and for plugin authors.

## Install

The packages and the API are Lavaplayer's. Only the coordinates change:

```kotlin
repositories {
    mavenCentral()
    maven("https://jitpack.io")
}

dependencies {
    implementation("com.github.SonaraHQ.SonaPlayer:lavaplayer:1.1.0")
}
```

When another library brings `dev.arbjerg:lavaplayer`, swap it so that only one of them is on the classpath:

```kotlin
configurations.all {
    resolutionStrategy.dependencySubstitution {
        val version = "1.1.0"
        substitute(module("dev.arbjerg:lavaplayer")).using(module("com.github.SonaraHQ.SonaPlayer:lavaplayer:$version"))
        substitute(module("dev.arbjerg:lava-common")).using(module("com.github.SonaraHQ.SonaPlayer:lava-common:$version"))
        substitute(module("dev.arbjerg:lavaplayer-natives")).using(module("com.github.SonaraHQ.SonaPlayer:lavaplayer-natives:$version"))
        substitute(module("dev.arbjerg:lavaplayer-ext-youtube-rotator")).using(module("com.github.SonaraHQ.SonaPlayer:lavaplayer-ext-youtube-rotator:$version"))
    }
}
```

## Plugins

A Lavalink plugin needs no change: compile against `dev.arbjerg:lavaplayer`, and it uses SonaPlayer when it runs on SonaLink. Only a plugin that uses an API added here, such as `SeekAwareTrackMarkerHandler` or `PcmFilterFactory.getSpeed()`, has to compile against SonaPlayer, and it then needs SonaLink to run.

## Changes from Lavaplayer

SonaPlayer is based on Lavaplayer 2.2.7.

- Marker handlers can learn about every seek with `SeekAwareTrackMarkerHandler`, so live lyrics keep working after a seek backwards.
- SoundCloud tracks play again. SoundCloud now serves them only as AAC over HLS.
- HTTP 308 redirects are followed.
- A partial response no longer cuts a track short.
- The socket timeout also applies while connecting through a proxy.
- Ogg files with several streams play, including files with cover art before the audio.
- Local files without a title tag get their file name as the title.
- Loud peaks no longer flip to the opposite sign from 400% volume up.
- A track that fails before playing anything always ends as `LOAD_FAILED`, after its exception.
- The position follows the track when a filter changes the speed. A `PcmFilterFactory` gives that speed with `getSpeed()`.
- A filter change is heard after about 0.2 seconds instead of 5.
- `AudioConfiguration.setOpusBitrateKbps` sets the bitrate of encoded audio, 128 kbps by default.
- Asking about a track that is starting no longer blocks until the track ends.
- Ogg radios go on after a lost connection, and Ogg files can start from a position.
- The native library uses Opus 1.6.1 and recent versions of the other codecs.

The [changelog](https://github.com/SonaraHQ/SonaPlayer/blob/main/CHANGELOG.md) covers each release. For the API itself, see the [Lavaplayer part of the README](https://github.com/SonaraHQ/SonaPlayer#readme).
