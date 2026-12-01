# Netdata Dashboard Russian localization

A community Russian-language overlay for the self-hosted Netdata v3 dashboard.

## Installation

1. Copy netdata-ru.js and netdata-ru.json to a directory readable by your local web server.
2. Adapt nginx.example.conf to your existing loopback reverse proxy. Preserve the existing access controls and TLS settings. The example uses an agent on port 19998 and a proxy on port 19999. If the agent already uses 19999, choose a different proxy port or change the agent port.
3. Run nginx -t and reload Nginx. Open /v3/ through the proxy.

If your dashboard requests hashed worker scripts at the root and receives 404, the example includes a narrow mapping for those scripts. Verify the path to the Netdata static files on your distribution.

The overlay translates visible text and selected accessibility attributes using a local JSON dictionary. Entries starting with @description: add contextual help for chart titles. The browser revalidates the dictionary every 30 seconds.

Tested with Netdata Agent v2.13.0 and Chrome. Coverage is partial and vocabulary may change between Netdata versions. Netdata Cloud and canvas-rendered text are outside the scope of this overlay.

This repository contains original localization files only. Netdata is a separate project with its own licensing. See https://github.com/netdata/netdata for details.
