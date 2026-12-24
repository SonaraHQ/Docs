# Sources

Turn a source on with `plugins.sonara.sources.<name>: true`. Its own settings go under `plugins.sonara.<name>`.

- **Direct**: SonaraSrc streams the audio of that service.
- **Mirror**: SonaraSrc only reads the track's details there. The audio comes from your [providers](mirroring.md).

## Without an account

| Source | Name | Search | Audio | Notes |
|---|---|---|---|---|
| SoundCloud | `soundcloud` | `scsearch:` | direct, mirror for previews | Lavalink has a SoundCloud source too. Enable only one of them. |
| Apple Music | `applemusic` | `amsearch:` | mirror | `mediaAPIToken` is optional. |
| Audiomack | `audiomack` | `admsearch:` | direct | |
| JioSaavn | `jiosaavn` | `jssearch:` | direct | |
| Gaana | `gaana` | `gnsearch:` | direct | Uses a third-party server by default. `apiUrl` changes it. |
| Pandora | `pandora` | `pdsearch:` | mirror | Uses a third-party token server by default. `remoteTokenUrl`, `csrfToken` or `authToken` change that. |
| Tidal | `tidal` | `tdsearch:` | mirror, or direct with your own hifi-api server (`hifiApis`) | Links load without a token. Tidal refuses searches with the built-in one: set `token`. |
| Flowery TTS | `flowerytts` | | direct | Text to speech. |

## With an account or a server

| Source | Name | Search | Audio | Needs |
|---|---|---|---|---|
| Spotify | `spotify` | `spsearch:` | mirror | `clientId`, `clientSecret` and [Sonara-API](spotify.md) |
| Deezer | `deezer` | `dzsearch:`, `dzisrc:` | direct | `arl`, `masterDecryptionKey` |
| Yandex Music | `yandexmusic` | `ymsearch:` | direct | `accessToken` |
| VK Music | `vkmusic` | `vksearch:` | direct | `userToken` |
| Qobuz | `qobuz` | `qbsearch:` | mirror | `userOauthToken` |
| Amazon Music | `amazonmusic` | `amzsearch:` | mirror | `apiUrl`, a compatible Amazon Music API server |
| yt-dlp | `ytdlp` | `ytsearch:` | direct | `yt-dlp` installed on the server |
| YouTube | `youtube` | `ytmsearch:` | none | Search and lyrics only. To play, add the [youtube-source plugin](https://github.com/lavalink-devs/youtube-source#plugin). |

> [!WARNING]
> Tokens, cookies and `arl` values open your account. Keep `application.yml` out of public repositories.

## SonaMeta

A [SonaMeta](../sonameta.md) server can answer for Spotify, Deezer and Apple Music before the sources above. It does not replace them: they play the tracks it finds.

## Change settings while the server runs

`/v4/sonara/config` reads and changes the settings while the music keeps playing. It is closed until you give it a password in `application.yml`:

```yaml
plugins:
  sonara:
    configPassword: "another password than the one of the node"
```

Send it in the `Sonara-Config-Password` header, next to the password of the node. Do not set one on a node you share with people you do not trust: whoever has it can replace your keys and send searches to another server.

- `GET` answers the settings. For the keys, tokens and passwords, it only says whether they are filled.
- `PATCH` changes the settings in its body, under the names of `application.yml`. They last until the server restarts, so change `application.yml` too.
- `DELETE` goes back to `application.yml` without a restart.

[SonaPanel](https://github.com/SonaraHQ/SonaPanel) does the same from a window, on one node or several. It is an optional, open-source app for Windows and Linux.

Three cases are different:

- Turning on a source that was off when the server started needs a restart. The answer is `400`.
- Changing the address of SonaMeta, of Sonara-API or of a `proxy` forgets its key or login, unless the same request gives it again.
- Changing a `proxy` can interrupt what its source is playing.

The [README of SonaraSrc](https://github.com/SonaraHQ/SonaraSrc#changing-the-config-at-runtime) has an example and the details.
