# SonaraHQ docs

The documentation of [SonaLink](https://github.com/SonaraHQ/SonaLink), [SonaraSrc](https://github.com/SonaraHQ/SonaraSrc), [SonaLyrics](https://github.com/SonaraHQ/SonaLyrics), [SonaPlayer](https://github.com/SonaraHQ/SonaPlayer), [Sonara-API](https://github.com/SonaraHQ/Sonara-API) and SonaMeta.

Read it at <https://sonarahq.github.io/docs/>.

## Fix or add something

For a small fix, open the page on the site and click the pencil at the top right. GitHub opens the file, and turns your edit into a pull request.

For more, every page is a Markdown file in [`src/`](src), and [`src/SUMMARY.md`](src/SUMMARY.md) is the menu. To see your changes, install [mdBook](https://rust-lang.github.io/mdBook/guide/installation.html) and run:

```bash
mdbook serve --open
```

Open your pull request against `main`. The site is updated a minute or two after the merge.

- Check what you write against the project itself: its code, its example configuration, a real response.
- Leave version numbers in the examples alone. `tools/versions.sh` writes the latest releases into the site every day.
- Never paste a real token, cookie or key in an example.

## Host it yourself

GitHub Pages serves the site. The same pages are also an image, `ghcr.io/sonarahq/docs:latest`, for `amd64` and `arm64`. Copy [`compose.yaml`](compose.yaml), then start it, and run the same line to update:

```bash
docker compose pull && docker compose up -d
```

It listens on `127.0.0.1:8081`, for a reverse proxy.

## License

[Apache License 2.0](LICENSE). The SonaLyrics API pages are based on the [LavaLyrics](https://github.com/topi314/LavaLyrics) README by topi314 and contributors, under the same license. The font is Archivo, under the [SIL Open Font License](theme/fonts/ARCHIVO-LICENSE.txt).
