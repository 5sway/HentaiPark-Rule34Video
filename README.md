# 5sway HentaiPark Manhwa Sources

Third-party source repository for **HentaiPark 0.15.6 Stable** (Source API v2).

## Sources

- **ManhwaH** — catalog feeds, sorting, genre filters, title details, translated/raw chapters and reader pages.
- **MangaDistrict** — WordPress Madara catalog, title search, series details, chapter list and reader pages.
- **HiperDex** — tRPC catalog, title search with sort/type/status/content-rating filters, series details and reader pages.

Rule34Video is intentionally not included because it is already built into HentaiPark.

## Install

Add this repository index in HentaiPark:

`https://raw.githubusercontent.com/5sway/HentaiPark-Rule34Video/main/index.json`

The index provides a SHA-256 digest for every plugin. HentaiPark verifies the downloaded script against that digest before installation.

## Compatibility

- HentaiPark Source API: `2`
- Minimum app version: `0.15.6`
- Plugin version: `0.1.0`

## Validation status

All three scripts passed JavaScript syntax checks and a local manifest/API-shape check. Their request formats and site-specific parsing are based on the published site integrations and observed site structures.

**Live smoke tests inside HentaiPark have not yet been completed.** The current environment could not resolve/reach the three source domains, and the web reader could not retrieve the API responses. Treat this first release as an initial test build: after installing, verify that each source can load its first feed, open a title, load the chapter list and display reader images. If a site has changed its API, CDN or markup, send the exact error and source name so the parser can be corrected. No placeholder hashes are used.
