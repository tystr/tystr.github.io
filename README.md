# tylerstroud.com

A one-page resume built with [Astro](https://astro.build). It ships as plain HTML with no client-side JavaScript.

## Update the content

Edit `src/resume.ts`, change the `updated` date, and push to `main`. GitHub Actions builds and publishes the site.
You can also edit that file directly on github.com.

The page, the structured data for search engines, `sitemap.xml`, `llms.txt` and the PDF are all generated from it.

## Run it locally

```
npm install
npm run dev
```

`npm run build` also makes the PDF, which needs Chrome or Edge installed. The PDF should stay at two pages; the build warns if it doesn't.

## Files

- `src/resume.ts`: all the content
- `src/pages/index.astro`: page layout
- `src/pages/resume-pdf.astro`: PDF layout
- `scripts/pdf.mjs`: prints that page to `tyler-stroud-resume.pdf`
- `src/styles.css`: styles, including dark mode and print
- `src/schema.ts`: structured data (JSON-LD)
- `public/og.png`: the image shown when the site is shared. It contains the headline, so replace it if that changes.
