---
title: "Taking your Shopify store global? Translation is only step one"
date: 2026-12-30 14:10:00 +0800
categories: [Conversion]
description: "Common pitfalls with languages, currencies, and multiple storefronts, and how to keep every market in sync."
minutes: 5
cover: f
cover_text: Global
---

Once one market is working, expanding abroad is a natural next step. The obvious plan is to copy the site and translate it. In practice, translation is only part of the job.

## One store or several

| Approach | Advantages | Considerations |
| --- | --- | --- |
| One store with Shopify Markets | Central management, lower cost | Less room to differ by market |
| A separate store per market | Full control of catalog, pricing, and operations | Multiple admins and themes to maintain |

For testing a new market, a single store is usually enough. Separate stores make more sense when product lines, teams, and campaign calendars diverge.

## The text most often left untranslated

Product titles and descriptions get translated. These corners often don't:

- Button labels and messages hard-coded in the theme
- Text that appears after an action, like cart updates or form errors
- Words embedded in images
- SEO titles and descriptions
- Order notification emails

That's why customer-facing text belongs in locale files or theme settings from day one. Before launch, I scan the code and pages with a script to flag likely untranslated text, then review it by hand.

## Leave room for longer words

The same sentence in German or French often runs longer than in English. Buttons, menus, and spec tables that fit perfectly can wrap or overflow. Build components that tolerate wrapping and test them in your longest language.

## Localize prices and conventions

- Currency symbol placement and decimal separators vary.
- Some markets expect tax-inclusive prices and others don't.
- Sizing, units, and date formats may need converting.
- Shipping, returns, and payment methods should match local expectations.

## Share one codebase

With several stores, the biggest risk is drift. After a year of separate edits you have several different codebases, and every feature must be built again for each.

A better approach is one shared base theme, with market differences kept in settings and locale files. Prove a feature in the main store, roll it out through a consistent process, and test each store individually.

When copying pages between stores, remember that images, videos, and product references don't exist in the new store until you migrate or replace them.

> Tidy up your main store's content structure before expanding. Every market after that gets easier.
