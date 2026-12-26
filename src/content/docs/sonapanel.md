---
title: SonaPanel
description: "Change the SonaraSrc settings of your nodes while the music plays, with an app for Windows and Linux or from a browser."
---

SonaPanel is an app for Windows and Linux that shows and changes the [SonaraSrc](/sonarasrc/install) settings of your nodes while the music keeps playing. You do not need it: SonaraSrc works the same without it. It speaks eight languages and starts in the one of your system. [SonaPanel Web](#in-a-browser) does the same from a browser, phone included.

![A node in SonaPanel: SonaMeta, the search order and the sources, with one change to apply](../../assets/images/sonapanel.png)

## Install

Download the app from the [latest release](https://github.com/SonaraHQ/SonaPanel/releases/latest). It runs without an installation.

| System | File | Good to know |
|---|---|---|
| Windows | `sonapanel.exe` | The app is not signed, so Windows may warn about an unknown publisher. Choose "More info", then "Run anyway". |
| Linux | `sonapanel-linux-x86_64.tar.gz` | For x86-64, from Ubuntu 22.04 or Debian 12 on. It needs OpenSSL 3, Vulkan or OpenGL, and a password store such as GNOME Keyring or KWallet. |

You can also [build it yourself](https://github.com/SonaraHQ/SonaPanel#build).

## In a browser

SonaPanel Web is a small server that you run next to your nodes, without the app:

```bash
curl -O https://raw.githubusercontent.com/SonaraHQ/SonaPanel/main/web/compose.yml
curl -o sonapanel.toml https://raw.githubusercontent.com/SonaraHQ/SonaPanel/main/web/sonapanel.example.toml
```

Fill in `sonapanel.toml`, run `docker compose up -d`, then open `http://localhost:8090`. The [README](https://github.com/SonaraHQ/SonaPanel/tree/main/web#readme) covers Windows, macOS, Linux without Docker, and phones.

## Connect a node

1. Update SonaraSrc to 1.5.0 or newer on the node.
2. Give its settings a password of their own:

   ```yaml title="application.yml"
   plugins:
     sonara:
       configPassword: "another password than the one of the node"
   ```

3. Restart the node.
4. Add the node with its address and both passwords, in the app or in the `sonapanel.toml` of SonaPanel Web.

:::caution
Whoever has this password can turn sources off, replace your keys and send searches to another server. Do not set one on a node you share with people you do not trust.
:::

## Change settings

Apply a change to one node or to all of them. It lasts until the node restarts. To keep it, use "Copy for application.yml" and paste the lines into that file.

A source that was off when the node started needs a restart to turn on. The other limits are under [Change settings while the server runs](/sonarasrc/sources#change-settings-while-the-server-runs), with the route that SonaPanel uses.

## Passwords and keys

- With the app, your system keeps the passwords in its credential store. SonaPanel Web reads them from `sonapanel.toml`, on your server. Both send them to their node and nowhere else.
- A node only says whether a key is set. You can replace or clear it, never read it.
