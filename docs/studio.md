# Bring your Studio draft into Website Kit

The Studio download remembers your choice of design, colours, business name, headline and opening paragraph. Your assistant can use it to start your local preview. **The rest is still a sample.** The example phone numbers, prices and claims need your attention before anyone sees the site.

## Start with your assistant

Unzip the Website Studio download outside the kit. Open `site/index.html` for an offline preview. The second file you need is `content/studio.json`. Keep it private. You can also use **Open saved draft** in Studio to edit it again.

Open a fresh, private copy of Website Kit in your assistant and say

> Read AGENTS.md and start with me. I have a Studio draft in Downloads. When we reach Build, follow docs/studio.md to bring it in. Show me the preview and help me replace every example with my own details.

Agree on the brief and tier first. If you already have a site, ask your assistant to apply the ideas to that site or try them in a separate copy of the kit. Keep your existing work.

## Import at the Build step

From the kit folder, use the actual path to your download. Keep the quotes around it.

```sh
node tools/studio.mjs init "/path/to/extracted-draft/content/studio.json"
```

The importer works offline. It takes the pages, scripts, fonts and pictures from the design bundled with this kit. It treats your words as plain text. It records the tier and template in `site/site.json` for the checker. Your draft file stays where it was. The words you chose will become public when you publish the site, so only use words you are happy to share.

The command needs an empty `site/` folder. A fresh kit's empty `.gitkeep` is fine. If the folder is missing, the command creates it. If the command stops, keep your files intact. Check that the download is a Studio JSON file, the path points directly to a local file and your copy includes the chosen design. An existing site, a linked folder or a mismatched kit can stop an import.

## Before you publish

1. [Preview the site locally](preview-server.md). Check the chosen tier in `site/site.json` matches the one you agreed on in `PROGRESS.md`. Importing leaves your progress and brief alone.
2. Use the approved brief to finish every page, including the error page. Keep the example second page only if it has a job to do. Otherwise remove it and its links. Check phone and email links, images, calculator inputs and results, prices, claims, opening hours and private details. Replace sample addresses in page metadata, `robots.txt` and the sitemap when you have the real address. Redraw the sharing image and home-screen icon.
3. Ask your assistant to run the review step and `node tools/check.mjs --json`. Check that it succeeds at the agreed tier, with both `ready` and `browserChecked` true. Read the site on a phone and a computer and approve the facts yourself. A checker cannot tell whether the price is yours.

Importing a draft never publishes it. Continue with the usual deployment step once you approve the finished site.
