---
title: SonaLyrics API
description: "The REST routes of SonaLyrics: lyrics of the current track, of any track, and live lyrics line by line."
---

The routes are on your SonaLink or Lavalink server, with the same `Authorization` header as the rest of its API. Many clients have methods or a plugin for LavaLyrics, which work here too.

By default, the lyrics come from the service of the track when it has some: a Deezer track asks Deezer first. `skipTrackSource=true` turns that off and follows your order.

## Lyrics of the current track

```http
GET /v4/sessions/{sessionId}/players/{guildId}/track/lyrics?skipTrackSource={skipTrackSource}
```

| Status | Meaning |
|---|---|
| `200` | a [Lyrics object](#lyrics-object) |
| `204` | no lyrics found |
| `400` | the guild ID is not a number |
| `404` | unknown session, or nothing is playing in this guild |

## Lyrics of any track

```http
GET /v4/lyrics?track={encodedTrack}&skipTrackSource={skipTrackSource}
```

| Status | Meaning |
|---|---|
| `200` | a [Lyrics object](#lyrics-object) |
| `204` | no lyrics found |

## Live lyrics

Subscribe a player, and each line arrives over the WebSocket when the track reaches it:

```http
POST /v4/sessions/{sessionId}/players/{guildId}/lyrics/subscribe?skipTrackSource={skipTrackSource}
```

Stop it with:

```http
DELETE /v4/sessions/{sessionId}/players/{guildId}/lyrics/subscribe
```

Both answer `204`. Subscribing on an unknown session or player gets a `404`, and a guild ID that is not a number a `400`.

A subscription lasts until you stop it or the player is destroyed. It covers the next tracks and survives a session resume.

### Events

They come with the [base fields of a Lavalink event](https://lavalink.dev/api/websocket.html#event-op).

| Event | Sent when | Fields |
|---|---|---|
| `LyricsFoundEvent` | the track has lyrics | `lyrics`: a [Lyrics object](#lyrics-object) |
| `LyricsNotFoundEvent` | the track has none | |
| `LyricsLineEvent` | the track reaches a line | `lineIndex`: its place in `lines`<br>`line`: a [Line object](#line-object)<br>`skipped`: whether a seek passed over it |

## Lyrics object

| Field | Type | Description |
|---|---|---|
| `sourceName` | string | the source that found the lyrics |
| `provider` | string | who provides them to that source |
| `text` | string or null | the lyrics as one text |
| `lines` | array of [Line objects](#line-object) | the lyrics line by line |
| `plugin` | object | extra data from the plugin |

## Line object

| Field | Type | Description |
|---|---|---|
| `timestamp` | int | start of the line, in milliseconds |
| `duration` | int or null | length of the line, in milliseconds |
| `line` | string | the text |
| `plugin` | object | extra data from the plugin |

```json
{
  "sourceName": "spotify",
  "provider": "MusixMatch",
  "text": null,
  "lines": [
    { "timestamp": 16770, "duration": null, "line": "First line of the song", "plugin": {} },
    { "timestamp": 21480, "duration": null, "line": "Second line of the song", "plugin": {} }
  ],
  "plugin": {}
}
```
