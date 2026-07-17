# Search visibility setup

The website now contains the technical search foundations that can be built into a static GitHub Pages site:

- self-referencing canonical URLs
- absolute Open Graph and Twitter metadata
- a root `sitemap.xml`
- a `robots.txt` reference to the sitemap
- `ProfilePage`, `Person`, `WebSite`, `CollectionPage`, `Article`, `WebApplication`, and breadcrumb structured data where appropriate
- article metadata in the reusable Deployment Strategy template
- `noindex` protection for the article template and 404 page

The live website address used throughout the metadata is:

```text
https://bhavyajadejaai.github.io/
```

## 1. Upload the SEO update

Upload the update package to the root of the GitHub Pages repository and wait for the Pages deployment to complete.

Then confirm these addresses work in a private browser window:

```text
https://bhavyajadejaai.github.io/
https://bhavyajadejaai.github.io/sitemap.xml
https://bhavyajadejaai.github.io/robots.txt
https://bhavyajadejaai.github.io/deployment-strategy/
https://bhavyajadejaai.github.io/case-studies/production-saas-transformation/
https://bhavyajadejaai.github.io/simulator/
```

## 2. Verify the site in Google Search Console

This step is tied to your Google account and cannot be pre-generated in the website package.

1. Open Google Search Console: https://search.google.com/search-console/welcome
2. Add a **URL-prefix property** using exactly:

   ```text
   https://bhavyajadejaai.github.io/
   ```

3. Choose **HTML file upload**.
4. Download the verification file Google gives you.
5. Upload that exact file, unchanged, to the root of the GitHub repository beside `index.html`.
6. Commit the file and wait for GitHub Pages to deploy.
7. Open the verification-file URL in an incognito window to confirm it is publicly accessible.
8. Return to Search Console and click **Verify**.

Do not rename or edit Google's verification file.

## 3. Submit the sitemap

After verification:

1. Open the property in Search Console.
2. Choose **Sitemaps**.
3. Submit:

   ```text
   sitemap.xml
   ```

4. Confirm Search Console reports the sitemap as successfully read.

## 4. Request indexing for the main pages

Use **URL Inspection** for each of these pages and request indexing:

```text
https://bhavyajadejaai.github.io/
https://bhavyajadejaai.github.io/deployment-strategy/
https://bhavyajadejaai.github.io/case-studies/production-saas-transformation/
https://bhavyajadejaai.github.io/simulator/
```

Repeat this for every article after it is published.

## 5. Validate structured data

Use Google's Rich Results Test:

https://search.google.com/test/rich-results

Test the homepage, case study, and each published article. The simulator also includes Schema.org markup, though it may not produce a Google rich-result preview.

For broader Schema.org validation, use:

https://validator.schema.org/

## 6. Add the site to Bing Webmaster Tools

1. Open Bing Webmaster Tools: https://www.bing.com/webmasters/
2. Sign in.
3. Choose the option to import sites from Google Search Console.
4. Authorise access and select `https://bhavyajadejaai.github.io/`.
5. Confirm that the sitemap was imported.

## 7. Publish each Deployment Strategy article correctly

For every new article:

1. Duplicate `deployment-strategy/article-template/`.
2. Rename the folder with the final lowercase URL slug.
3. Replace every `REPLACE` marker in the article's `index.html`.
4. Use ISO dates (`YYYY-MM-DD`) in metadata and JSON-LD.
5. Delete the template's `noindex` meta tag before publishing.
6. Add the article to `deployment-strategy/index.html`.
7. Feature the newest article on the homepage where appropriate.
8. Add the article's canonical URL and accurate `lastmod` date to `sitemap.xml`.
9. Commit, deploy, test, and request indexing.

Do not add the template itself to the sitemap.

## 8. Keep external profiles consistent

Use the same core identity on LinkedIn, the portfolio, the résumé, and professional biographies:

```text
AI Deployment Strategist
Enterprise AI deployment
Agent operating models
Evals and governance
Production adoption
Sydney / JAPAC
```

The website is the proof layer. LinkedIn, referrals, talks, articles, and relevant external links are the discovery layer.
