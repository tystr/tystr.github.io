# tylerstroud.com

A one-page resume built with [Astro](https://astro.build). It ships as plain HTML with no client-side JavaScript.

## Update the content

Edit `src/resume.ts`, change the `updated` date, and push to `main`. GitHub Actions builds and publishes the site.
You can also edit that file directly on github.com.

The page, the structured data for search engines, `sitemap.xml`, `llms.txt`, and the PDF are all generated from it.

## Run it locally

```
npm install
npm run dev
```

`npm run build` also makes the PDF, which needs Chrome, Edge, or Chromium installed. It shrinks the text slightly if needed to stay at two pages, and stops if that isn't enough.
The download link doesn't work under `npm run dev`. To check the PDF, run `npm run build`, then `npm run preview`.

## Files

- `src/resume.ts`: all the content
- `src/pages/index.astro`: page layout
- `src/pages/resume-pdf.astro`: PDF layout
- `scripts/pdf.mjs`: prints that page to `tyler-stroud-resume.pdf`
- `src/styles.css`: styles, including dark mode and print
- `src/schema.ts`: structured data (JSON-LD)
- `public/og.png`: the image shown when the site is shared. It contains the headline, so replace it if that changes.
