Tweener Lighting Study Viewer - self-hosted package
====================================================

Upload this whole folder (keep the structure) to any static web host,
e.g. Netlify, GitHub Pages, Cloudflare Pages or an S3 bucket.
index.html is the dashboard.

It must be served over http(s); double-clicking index.html from your
computer will not load the 3D view (browsers block that for local files).
To preview locally:  python3 -m http.server   then open http://localhost:8000/

GitHub Pages: keep the hidden .nojekyll file in the folder root. Without it
GitHub skips the _ds folder and the fonts/styles will not load.
File names are case-sensitive on GitHub - upload them unchanged.

Embed on Squarespace (Code block):

  <iframe id="tweener-viewer" src="https://YOUR-HOST/index.html"
          style="width:100%;height:860px;border:0;display:block"
          title="Tweener Lighting Study Viewer" loading="lazy"></iframe>
  <script>
  window.addEventListener('message', function (e) {
    var f = document.getElementById('tweener-viewer');
    if (!f || e.source !== f.contentWindow || !e.data || e.data.type !== 'tweener-height') return;
    f.style.height = e.data.height ? e.data.height + 'px' : '860px';
  });
  </script>

On phones and small tablets (900px wide or less) the viewer stacks into one
column and tells the page how tall it is, so the script grows the iframe to
fit and visitors scroll the page normally. On desktop it stays 860px.

Everything is included locally (React, three.js, jsPDF, fonts, images) except the
Bebas Neue label font, which loads from Google Fonts (falls back to
Helvetica Neue if unavailable).

Folder contents
  index.html      the dashboard
  support.js      page runtime
  _ds/            Fast-Dry Courts design system (fonts, tokens)
  assets/         renders, heat maps, legends, thumbnails, logo
  vendor/         React 18.3.1, three.js 0.160.0, jsPDF 2.5.1 (with licenses)
