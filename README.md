# SonaraHQ docs

The documentation of [SonaLink](https://github.com/SonaraHQ/SonaLink), [SonaraSrc](https://github.com/SonaraHQ/SonaraSrc), [SonaLyrics](https://github.com/SonaraHQ/SonaLyrics), [SonaPlayer](https://github.com/SonaraHQ/SonaPlayer), [Sonara-API](https://github.com/SonaraHQ/Sonara-API), [SonaPanel](https://github.com/SonaraHQ/SonaPanel) and SonaMeta.

Read it at <https://docs.sonarahq.dev>.

## Fix or add something

For a small fix, open the page on the site and click "Edit page" at the bottom. GitHub opens the file, and turns your edit into a pull request.

For more, every page is a Markdown file in [`src/content/docs/`](src/content/docs), and the menu is in [`astro.config.mjs`](astro.config.mjs). The colors and the layout are in [`src/styles/`](src/styles). The site runs on [Starlight](https://starlight.astro.build). To see your changes, install Node.js 24 or newer and run:

```bash
npm install --global corepack
corepack enable
pnpm install
pnpm dev
```

The search only works after `pnpm build`, with `pnpm preview`. The build also fails on a link to a page or a heading that does not exist.

Open your pull request against `main`. A merge builds a new image, and the site changes when the server pulls it.

- Link to a page by its address, without an extension: `/sonarasrc/sources`.
- Check what you write against the project itself: its code, its example configuration, a real response.
- Give a new page a `description` in its header, one sentence. Google and Discord show it under the title.
- Leave version numbers in the examples alone. `tools/versions.sh` writes the latest releases into the site every day.
- Never paste a real token, cookie or key in an example.

## Host it

The site is an image, `ghcr.io/sonarahq/docs:latest`, for `amd64` and `arm64`. Copy [`compose.yaml`](compose.yaml), then start it, and run the same line to update:

```bash
docker compose pull && docker compose up -d
```

It listens on `127.0.0.1:8081`, for a reverse proxy.

## License

[Apache License 2.0](LICENSE). The SonaLyrics API pages are based on the [LavaLyrics](https://github.com/topi314/LavaLyrics) README by topi314 and contributors, under the same license. The font is Archivo, under the [SIL Open Font License](src/assets/fonts/archivo-license.txt).
