# Builds — The Roadman

The Builds showcase page, presenting software, automation, and trading projects by John Eseoghene Efe. This repository is pending a rename from `trojan-horse-preview` to `Builds`.

- Current page: https://theroadman.me/trojan-horse-preview/
- After the rename: https://theroadman.me/Builds/

`index.html` is a single static page with inline styles. It features RoadMan Clipper, RoadMan Trader, The RoadMan Luxury, Trading S&D Zones, Crypto Discord Bot, and RoadMan Agents, with links to public repositories and contact options. Open `index.html` in a browser to view it locally; no build step is needed. The site is published with GitHub Pages.

## Other files

The repository also contains earlier studio pages in `about/`, `contact/`, `services/`, `work/`, and `dispatch_console.html`, along with scripts for Telegram slide publishing, slide image export, wallet-address updates, and deployment. These are separate from the Builds page.

The workflow in `.github/workflows/verify-dom.yml` runs `node verify_dom_injection.js` to check that the repository does not contain the former prospect list or internal CRM markup.
