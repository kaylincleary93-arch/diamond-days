# Diamond Days Painting Studio — PWA 1.5.0

This is a static web app; no backend, database server, account, or build step is needed. All 20 coloring pages, 20 thumbnails and the cover are preserved byte-for-byte from V1.4.1 iPhone. The original standalone HTML edition is not changed.

## Before publishing
**GitHub Pages sites are publicly accessible.** The public repository and deployed artwork can be downloaded by others. Publish only if you are comfortable distributing the digital illustrations from your Amazon coloring book. No deployment has been made by this package.

## Deploy with GitHub Pages
1. Extract the ZIP into a folder on your computer. The files including `index.html`, `.nojekyll`, `sw.js`, `artwork/`, and `icons/` must sit at the root of the repository, not inside an extra folder.
2. On GitHub create a public repository, e.g. `diamond-days`, if you use GitHub Free.
3. Upload the extracted files and folders to the `main` branch. On the GitHub web UI, use **Add file → Upload files** and drag the extracted folder contents; make sure hidden `.nojekyll` is included (or create an empty file with that name in GitHub). Alternatively commit the files from your local Git client.
4. Go to **Settings → Pages**. Under Build and deployment choose **Deploy from a branch**, then `main` and `/(root)`; save.
5. Wait for the Pages deployment to finish. Open the URL shown in Settings → Pages, typically `https://YOUR-USERNAME.github.io/diamond-days/`. Enable **Enforce HTTPS** if offered.
6. Open in Safari on iPhone; verify a page displays and can be painted. In the app, open Help (?) and wait until it says **Offline ready — all 20 pages cached**. On Android use Chrome; installation may appear via the browser menu.

GitHub instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Install on iPhone
1. Open the deployed HTTPS URL directly in Safari, not a local file preview.
2. Tap Share, then **Add to Home Screen** (if needed, find the action in the share sheet). Follow the prompts.
3. Launch from the new icon. Open Help → offline status; keep internet connected until all assets are cached on that installation.
4. Test offline: after completion, enable airplane mode and reopen; try another page. iOS may evict stored data or isolate app storage by browser and installation. Keep PNG exports as backups.

## Remote troubleshooting
If the user sees a blank canvas, open the app's Help → **Open device diagnostics**, or send the direct URL `https://YOUR-USERNAME.github.io/diamond-days/diagnostics.html`. Tap **Run tests**. Send the report screenshot including the image and canvas previews. It checks image decode, small and full-resolution canvas readback, storage, service worker and offline cache completeness; nothing is sent automatically. If a painting page fails to initialize, the main app displays a read-only image preview if available and a retry/diagnostics banner rather than pretending painting is ready. The diagnostic result does not prove all gestures work; please test on physical iPhone and Android.

## Local preview
From the extracted directory run `python -m http.server 8000` and visit `http://localhost:8000/`. Service workers work on localhost or HTTPS; opening index.html directly as a file is not the PWA deployment.

## Storage and privacy
Artwork is painted and stored on the device. No login, advertising, tracker, or upload endpoint. Gallery and drafts depend on browser storage; local-file saves from older editions do not automatically move to the hosted origin. Export finished PNGs before switching. Offline files can be evicted by the operating system.

## Updates
Upload all changed files as one commit. For a future release, update the version in `sw.js`, `offline-files.json`, `boot.js`, and `diagnostics.js`, and ensure the manifest of offline files matches the service worker. Keep the URL and repo path unchanged to preserve existing origin-local data. The new worker precaches the complete release before activating. Close/reopen or reload after deployment.

## Validation
- Original JPEG byte hashes in `artwork-hashes.json` for all 41 images.
- All 20 full illustrations loaded and rendered in automated canvas tests; fill, rainbow/glitter, text, undo/redo, draft fallback restoration, orientation sizing and arrows checked.
- All 54 offline URLs validated with a simulated local HTTP server scoped to /diamond-days/, service worker install/activate/fetch handlers and offline reads.
- JavaScript syntax and manifest/ZIP structure checked.
- Physical Safari, iPhone home-screen installation and touch gestures still require device testing. No public URL was created.
