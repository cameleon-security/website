# CAMELEON technical SEO review

Local review completed on 30 December 2026. No deployment, DNS edits, domain changes or Search Console submissions were made.

## Findings and changes

The original site returned an empty React root and the same English-language template and metadata on every route. The live sitemap URL returned the homepage HTML. A missing URL returned HTTP 200. The site lacked canonicals, structured data and page-level H1 headings. Some content depended on scrolling. The audit verified the non-www homepage redirected to www. These observations cannot establish the cause of a ranking change.

CRA still builds the browser app. A Node script then renders the real components using React 18 and StaticRouter. It resolves assets through the CRA manifest and writes route HTML. The browser hydrates matching pages. Leaflet and WhatsApp mount in the browser. The service cards and engagement illustration remain in the document and animate on first entry. Cards link to Contact as before. French alt text describes informative images and decorative images have empty alternatives.

All three pages have French metadata, a unique title and description, one absolute www canonical, Open Graph and Twitter large-image tags using the existing Casablanca skyline, and one H1. The same code updates the head on navigation.

| URL | Generated HTML | Content and schema |
| --- | --- | --- |
| / | build/index.html | Agency, enquiries and services. WebPage, WebSite and one LocalBusiness |
| /services | build/services/index.html | Private and professional services. WebPage |
| /contact | build/contact/index.html | Address, phone, email and form. ContactPage |

The business and website have stable IDs referenced by the pages. LocalBusiness is an Organization subtype. [Schema.org deprecates the generic ProfessionalService type](https://schema.org/ProfessionalService). No ratings, testimonials, opening hours or credentials were added to the graph. Confirm the displayed address and phone remain current before release.

## File inventory

- Created this report, `public/sitemap.xml`, `scripts/prerender.js`, `scripts/check-prerender.js`, `src/seo.js`, `src/useMounted.js`, `src/components/AgencyMap.js` and `vercel.json`.
- Updated the existing untracked `.gitignore` to exclude build output, plus `package.json`, `package-lock.json`, `public/index.html` and `public/robots.txt`.
- Updated `src/App.js`, `src/AppRouter.js`, `src/index.js` and `src/index.css`.
- Updated components in `src/components/` — Contact, ContactForm, ContactPage, Engagement, Introduction, MissionsPart, Navbar, NotFound, PourquoiNous, Rappelez, ServicesPage, ServicesPart and Temoignage.
- Updated styles in `src/css/` — Introduction, MissionsPart, Rappelez and ServicesPart.
- Removed `public/_redirects`, the old catch-all SPA rule. No assets were renamed.

The existing Babel core, React preset and CommonJS transform are now explicit development dependencies for loading JSX at build time. JSDOM is an explicit development dependency for generating and testing head markup. No new browser dependency.

## Reproduce the checks

The public HTTPS origin is set once in `.env` as `REACT_APP_SITE_URL`. Include this public setting in Git. Keep secrets out of it. A Vercel environment variable with that name overrides the default. Keep the production origin on previews. Restart development or rebuild after changes.

Edit page metadata in `src/config/pages.json`. The browser and build share `src/config/site.js`. The npm prestart and prebuild hooks run `scripts/generate-crawl-files.js` to refresh `public/robots.txt` and `public/sitemap.xml`. Edit the generator for format changes since both output files are overwritten.

Run from the repository root with development dependencies installed.

```sh
npm install
npm run build
node scripts/check-prerender.js
```

The strict CI build passed locally with Node 20.15.0 and npm 10.7.0. Browserslist reported stale data. The automated checks passed for static content, headings, image references, links, metadata before and after hydration, JSON-LD parsing and entity relationships, sitemap XML, robots, 404 content, map and WhatsApp initialization, and service-to-contact navigation.

Separate local headless Chrome checks passed at 1366 and 390 pixels, including direct loads, reloads, menu visibility, service animation and contact navigation. Main content was visible with the JS bundle blocked. External requests were blocked. No email, WhatsApp delivery or external map tiles were tested. Local HTTP status tests used a static server simulating the rewrites. Vercel behavior and Google interpretation still need live checks.

## Vercel preview and release

1. Review the diff and include all new source files and scripts. Keep build and node_modules out of Git. Use a non-production branch for the preview.
2. In the existing Vercel project, check Settings → Build and Deployment. The root must contain package.json and vercel.json. Keep development dependencies available at build time. The [project configuration](https://vercel.com/docs/project-configuration/vercel-json) selects Other for static hosting, runs npm run build and publishes build. CRA remains the compiler. Check for any conflicting dashboard rule rewriting all paths to index.html. Keep domain redirects, DNS and HTTPS unchanged.
3. Open the branch Preview deployment. Check the logs for the three prerendered routes and /404. Open each route directly and reload. View page source to confirm its unique title, canonical and actual text. Preview canonicals intentionally point to production.
4. In the Network panel check the three pages return 200, /sitemap.xml returns XML, /robots.txt returns plain text, and a made-up path returns HTTP 404. Verify the sitemap lists only the three canonical URLs. Check mobile menus, both forms, WhatsApp and map tiles. Resolve any mismatch before release.
5. After review, merge to the production branch or promote the approved preview using the existing release workflow. Repeat the checks on www. Verify HTTP and the apex domain reach the intended HTTPS www URLs.
6. Submit https://www.detective-prive-casablanca.com/sitemap.xml in Search Console under Sitemaps. Use URL Inspection → Test Live URL for each page. Check the rendered content and declared canonical. Validate the homepage in the Rich Results Test and Schema Markup Validator. Monitor the selected canonical, indexing, impressions and clicks after recrawling. Rankings and crawl timing cannot be guaranteed.
