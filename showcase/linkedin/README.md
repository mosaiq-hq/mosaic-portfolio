# Mosaic LinkedIn carousel

Open **index.html** in a browser to preview the eight slides. Zoom out to see the full 1080 × 1350 canvas. The template runs independently of the portfolio. It can live under `showcase/linkedin/` or in its own folder.

## Edit and export

Use Node.js 22.13+ and run these commands from this folder.

```sh
npm ci
npx playwright install chromium
npm run export
```

If you already have Chromium, set the CHROME environment variable to its executable path. The default export uses the bundled screenshots and works offline once dependencies and Chromium are installed.

- Edit the text and links in **index.html**. Edit layout and type in **carousel.css**. The tokens and themes in **assets/** come from the portfolio. Fraunces and Inter are bundled with their licenses.
- The **output/** folder contains the eight numbered PNG slides, the LinkedIn PDF and a contact sheet. The script checks image loading, font availability, major layout bounds, dimensions, PDF page count and the QR destination.
- If the live URL changes, update the HTML links, QR target and validation in **export.cjs** together.

## Refresh site captures

Run `npm run capture` to generate all ten PNG screenshots in `screenshots/` and refresh the four optimized WebP files in `stills/` from the live portfolio. Run `npm run capture -- home day night blog` to refresh only the views used in the slides. To capture a local build, set MOSAIC_SITE to its origin, such as http://localhost:5173. Review the saved PNGs before exporting again.

The journal capture uses only the published article grid in light mode. The intro capture pauses playback at 1.25 seconds and extends the browser tab’s intro timeout while assets load. The two apartment frames are centered with CSS. The other views use reduced motion to skip the intro. The capture script makes no changes to the hosted site.

## Credits

Alireza Arabshahi and Baran Sheikhestani created Mosaic. The logo, portraits, illustrations, fonts and theme files come from [the Mosaic repository](https://github.com/mosaiq-hq/mosaic-portfolio). Screenshots come from [the production site](https://www.mosaiq.ir/). The cover uses the competition result supplied by the team.
