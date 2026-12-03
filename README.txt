UFS Stock Reel Maker | Static hosting

1. Extract the ZIP. Upload index.html, manifest.webmanifest, sw.js and the
   icons folder together to your static hosting directory.
2. Open the published HTTPS address. The app can live at the domain root
   or in a subfolder such as /reel-maker/. Use the trailing slash for a
   subfolder address, and keep sw.js alongside index.html.
3. In Chrome or Edge, use the browser's Install option. On iPhone, open
   the site in Safari and choose Share > Add to Home Screen.
4. Open the published app once while online so it can cache its files
   for offline launch.

The app uses static files and requires no build step or backend. If you
configure MIME types manually, serve manifest.webmanifest as
application/manifest+json and sw.js as text/javascript.
