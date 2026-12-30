# Rick's Shopify Notes

Live site: https://rick-shopify.github.io

## Contact details

Set `contact_email` or `contact_wechat` in `_config.yml`. Empty fields are hidden.

## Publishing an article

Create a file in `_posts` named `YYYY-MM-DD-title.md`, for example `2027-01-05-liquid-tips.md`:

```markdown
---
title: "Article title"
categories: [Store Setup]
description: "One-sentence summary shown on cards and under the title"
minutes: 5
cover: a
cover_text: Guide
---

## Heading

Body text.
```

- `cover` accepts `a` through `f` for six color schemes. `cover_text` is the short word on the cover.
- After you commit to `main`, the site updates within a couple of minutes.

## Liquid code in articles

Wrap Shopify Liquid code in raw tags, or the build may fail:

    {% raw %}
    {{ product.title }}
    {% endraw %}

## Editing site content

- Site name, description, contact details: `_config.yml`
- Homepage copy and services: `index.html`
- About page: `about.md`
- Contact page: `contact.html`
- Styles: `assets/style.css`
