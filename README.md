# Rick's Shopify Notes

Live site: https://rick-shopify.github.io

## Contact details

Set `contact_email` or `contact_wechat` in `_config.yml`. Empty fields are hidden.

## Contact form and analytics

All in `_config.yml`:

- `form_endpoint`: a form backend URL such as `https://formspree.io/f/xxxx`. While empty, the form opens the visitor's email app.
- `goatcounter_code`: the `yourcode` part of `yourcode.goatcounter.com`. Records visits plus clicks on contact buttons and form submits.
- `cloudflare_analytics_token`: token from Cloudflare Web Analytics (visits only).

## Publishing an article

Create a file in `_posts` named `YYYY-MM-DD-title.md`, for example `2027-01-05-liquid-tips.md`:

```markdown
---
title: "Article title"
categories: [Store Setup]
description: "One-sentence summary shown on cards and under the title"
seo_title: "Optional shorter title for search results"
image: /assets/og/default.png
services: [shopify-store-setup]
related: [shopify-speed, apps-or-custom]
minutes: 5
cover: a
cover_text: Guide
---

## Heading

Body text.
```

- `cover` accepts `a` through `f` for six color schemes. `cover_text` is the short word on the cover.
- `image` is a 1200×630 sharing image. `services` lists files in `_services` (the first sets the call to action). `related` lists other article slugs.
- When you substantially revise an article, add `last_modified_at: 2027-02-01`.
- After you commit to `main`, the site updates within a couple of minutes.

## Liquid code in articles

Wrap Shopify Liquid code in raw tags, or the build may fail:

    {% raw %}
    {{ product.title }}
    {% endraw %}

## Editing site content

- Site name, description, contact details: `_config.yml`
- Homepage copy: `index.html`
- Service pages: `_services/`
- Work samples: `work/index.html` and `assets/demo.js`
- SEO tags and structured data: `_includes/seo.html`
- About page: `about.md`
- Contact page: `contact.html`
- Styles: `assets/style.css`
