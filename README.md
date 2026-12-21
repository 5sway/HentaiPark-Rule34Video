# Rule34Video for HentaiPark

A minimal third-party HentaiPark source for **HentaiPark 0.15.6 Stable**.

## What it does

- Adds a Rule34Video entry to HentaiPark.
- Opens `https://rule34video.com/` in HentaiPark's controlled in-app WebView.
- Leaves browsing, search, filters, sorting, age/site confirmation, and video playback to the original website.

This is a **WebView launcher**, not a native video catalog. It does not scrape, retrieve, or index Rule34Video pages, video metadata, thumbnails, or media URLs. The source returns one static entry and opens the original site.

## Install

In HentaiPark:

1. Open **My → Sites → Add site**.
2. Add this repository index URL:

   `https://raw.githubusercontent.com/5sway/HentaiPark-Rule34Video/main/index.json`

3. Open the repository, install **Rule34Video**, then open the source and tap its single entry.

## Compatibility

- HentaiPark API: `2`
- Minimum app version: `0.15.6`
- Source version: `0.1.0`

## WebView limitations

The in-app browser is restricted to the declared Rule34Video domain and its subdomains. If the original site relies on a third-party player frame or external navigation domain, HentaiPark may block that component. No additional domains are allowlisted without verifying that they are required and appropriate.

Use only if you are an adult and access is lawful where you live. The original website controls its content, account requirements, age checks, and availability.

## Files

- `index.json` — HentaiPark third-party source repository index.
- `rule34video.js` — source plugin.
