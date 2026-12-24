# SEO (खोज अनुकूलन)

Site: https://anveshix.github.io/ifinite-horizon/ · Sitemap: https://anveshix.github.io/ifinite-horizon/sitemap.xml

```
node tools/seo/extract.cjs && node tools/seo/build.mjs && npm run build:pwa   # `--check` runs inside `npm test`
```

* Page data comes from the running app, saved to tools/seo/chapters.json. Edit the data, not the generated pages.
* `tools/seo/lib.mjs` is the same file in all five Anveshix app repos; change them together.
* Each build creates canonical, Open Graph and structured-data tags, one page per topic and links to the sister apps.

## Owner steps (once)
1. https://search.google.com/search-console → Add property → **URL prefix** → the site URL above.
2. Choose the **HTML tag** method, paste the token into `googleVerification` in `tools/seo/build.mjs`, rebuild, merge.
3. Press Verify, then Sitemaps → submit `sitemap.xml`. Use URL Inspection → Request indexing for the home page.

`robots.txt` in a project site is not read by Google (only `anveshix.github.io/robots.txt` is), so submit the sitemap by hand.
