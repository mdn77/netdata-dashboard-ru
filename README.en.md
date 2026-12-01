# Netdata Dashboard Russian Localization

[Русский](README.md) · [English](README.en.md) · [Installation](#installation) · [Updating and removing](#updating-and-removing)

A local Russian-language overlay for the advanced **Netdata v3** dashboard. It translates menus, settings, templates and chart labels, and adds practical descriptions to key metrics. The overlay runs through a local Nginx proxy and requires no cloud translation service.

## Screenshots

**Resource overview.** CPU, memory, disk, and network metrics.

![Netdata resource overview with Russian labels](docs/metrics-overview.webp)

**Dashboard templates.** Starter layouts for building your own monitoring dashboards.

![Netdata dashboard templates](docs/dashboard-templates.webp)

The screenshots were taken during localization and still contain some English labels.

## Installation

**Requirements:** a Netdata Agent with the `/v3/` dashboard, Nginx with `http_sub_module`, and `sudo` access. Tested with Netdata Agent 2.13.0 and Chrome.

1. Clone the project and install the two localization files.

```bash
git clone --branch ru-localization https://github.com/mdn77/netdata-dashboard-ru.git
cd netdata-dashboard-ru
sudo install -d -m 0755 /var/www/netdata-dashboard-ru
sudo install -m 0644 netdata-ru.js netdata-ru.json /var/www/netdata-dashboard-ru/
```

2. Check the ports in `nginx.example.conf`. The example expects the Netdata Agent at **127.0.0.1:19998** and Nginx at **127.0.0.1:19999**. If the agent already owns port 19999, choose another proxy port or move the agent to 19998. To move it, set `bind to = 127.0.0.1` and `default port = 19998` in the `[web]` section of `/etc/netdata/netdata.conf` and restart Netdata. If you have an existing reverse proxy, merge the relevant `location` blocks and preserve its access controls and TLS settings.

3. For a separate proxy, install the adapted configuration, check it, and verify that the dictionary is served.

```bash
sudo install -m 0644 nginx.example.conf /etc/nginx/conf.d/netdata-dashboard-ru.conf
sudo nginx -t && sudo systemctl reload nginx
curl -fsS http://127.0.0.1:19999/netdata-ru.json >/dev/null
```

4. Open [http://localhost:19999/v3/](http://localhost:19999/v3/). For a remote server, run the tunnel on the computer running your browser. Replace `user@server` with your SSH destination.

```bash
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:19999:127.0.0.1:19999 user@server
```

If the dashboard loads in English, check that the browser receives HTTP 200 for `/netdata-ru.js` and `/netdata-ru.json`, then reload the tab.

## Updating and removing

- **Update:** Run `git pull --ff-only` in your clone and reinstall both localization files. The browser revalidates the dictionary roughly every 30 seconds. Reload the page after updating the loader.
- **Contribute:** Add an English string and its Russian equivalent to `netdata-ru.json`. Keys prefixed with `@description:` add contextual help for chart titles.
- **Remove:** Remove the dedicated Nginx config or the added locations and `sub_filter` from your existing proxy. Run `nginx -t` and reload Nginx. If you moved the agent to a different port for the overlay, restore its previous port once it is free.

Coverage is partial. New strings, canvas-rendered labels, and Netdata Cloud may remain in English. The overlay leaves the installed Netdata package files intact. The localization module is licensed under [MIT](LICENSE).
