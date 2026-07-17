# Publishing a Deployment Strategy article

## 1. Duplicate the template

Copy:

```text
deployment-strategy/article-template/
```

Rename the copied folder to a lowercase, hyphenated URL slug, for example:

```text
deployment-strategy/start-with-the-workflow-not-the-model/
```

## 2. Replace every template marker

Open the copied `index.html` and search for:

```text
REPLACE
```

Replace every marker, including:

- article title
- article description
- article slug
- series number
- visible publication date
- ISO publication and modification dates (`YYYY-MM-DD`)
- image description
- primary and secondary topics
- article introduction, headings, and body

## 3. Remove noindex

Delete this line from the copied article before publishing:

```html
<meta name="robots" content="noindex,follow">
```

Keep that line in the original `article-template` folder.

## 4. Add the article to the series page and homepage

Update:

```text
deployment-strategy/index.html
index.html
```

Link to the folder URL with a trailing slash.

## 5. Add the article to the sitemap

Add an entry to the root `sitemap.xml`:

```xml
<url>
  <loc>https://bhavyajadejaai.github.io/deployment-strategy/YOUR-ARTICLE-SLUG/</loc>
  <lastmod>YYYY-MM-DD</lastmod>
</url>
```

Do not add drafts or the article template.

## 6. Publish and inspect

Commit the files, wait for GitHub Pages to deploy, then test the article on desktop and mobile. After Google Search Console is connected, inspect the article URL and request indexing.
