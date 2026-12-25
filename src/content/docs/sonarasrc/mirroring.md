---
title: Mirroring
description: "Choose where SonaraSrc finds the audio of Spotify, Apple Music and the other services that only give details."
---

Services such as Spotify and Apple Music give the details of a track, not its audio. SonaraSrc then looks for the same recording on another service: that is a mirror.

## Providers

`providers` lists where to look, in order:

```yaml title="application.yml"
plugins:
  sonara:
    providers:
      - "dzisrc:%ISRC%"
      - "dzsearch:%QUERY%"
      - "scsearch:%QUERY%"
```

- `%ISRC%` is the code of the recording. It finds the exact one. A provider with it is skipped for a track without an ISRC.
- `%QUERY%` is the title and the artist.

Put the `%ISRC%` providers first, and keep at least one with `%QUERY%` after them. The source of each provider must be [enabled](/sonarasrc/sources).

Most tracks of a Spotify playlist have no ISRC. With [SonaMeta](/sonameta) configured, SonaraSrc asks it for one when the track is played.

## How a search result is chosen

A result of a `%QUERY%` search plays when it is the same recording:

- both titles hold the same words, without the artists' names and words such as "feat." or "Official Video"
- one of the artists appears in the result
- the lengths are at most 10 seconds apart

So a karaoke, sped up, slowed or remix version is skipped, and the next result or provider is tried.

When nothing matches, the closest result plays: every word of the title, no version word, at most 10 seconds apart. Without one, the first result plays.

## SoundCloud previews

SoundCloud only gives a 30-second preview of some tracks. SonaraSrc finds a mirror for them while loading. As a provider, `scsearch:` skips previews.
