# CivicSense AI split source

This workspace contains the split version of the original single-file HTML app. Open `index.html` in a browser to run it.

The HTML markup remains in `index.html`, shared styles live in `src/styles/main.css`, and browser scripts are split by feature under `src/`. The scripts are intentionally loaded as classic browser scripts so the existing inline HTML handlers keep working.
