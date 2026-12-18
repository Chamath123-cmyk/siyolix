SIYOLIX SEO GATEWAY — STATIC HTML/CSS/JS

Files:
- index.html                 SIYOLIX company entry
- flashdrop-download.html    FlashDrop keyword entry
- chamath.html               Founder keyword entry
- assets/style.css           Black/white intro animation
- assets/app.js              Animated intro + redirect
- robots.txt / sitemap.xml   Search engine discovery

BEFORE DEPLOYING:
1. Replace YOUR-NETLIFY-SITE.netlify.app in robots.txt and sitemap.xml with your real Netlify subdomain.
2. Upload the CONTENTS of this folder to a Netlify site (not the parent folder).
3. Open these URLs to test:
   /                         -> https://siyolix-api.chamathneranjana854.workers.dev
   /flashdrop-download.html  -> https://siyolix-api.chamathneranjana854.workers.dev/#products
   /chamath.html             -> https://siyolix-api.chamathneranjana854.workers.dev/#contact
4. Add the sitemap URL in Google Search Console:
   https://YOUR-NETLIFY-SITE.netlify.app/sitemap.xml
5. Request indexing for all three page URLs.

SEO NOTE:
Search engines choose rankings and displayed URLs. The pages contain relevant titles, descriptions,
content and structured data, but no site can guarantee a specific query-to-result mapping or ranking.
The intro uses a short JavaScript redirect; some crawlers may treat redirecting pages differently.
For best long-term SEO, the destination pages should also contain matching page titles and useful,
crawlable content. A new domain/site may take days or weeks to appear in search.
