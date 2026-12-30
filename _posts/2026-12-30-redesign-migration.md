---
title: "Traffic or sales dropped after a redesign? Look here first"
date: 2026-12-30 14:20:00 +0800
categories: [Growth]
description: "Search indexing, ad tracking, and legacy features are easy to lose in a theme switch. Includes a pre-launch checklist."
minutes: 5
cover: e
cover_text: Revamp
---

The new site launches and looks great. A few days later, organic traffic dips or ad conversions stop adding up. Usually the design isn't to blame. The invisible pieces of the old site just didn't make the move.

## Audit the old store first

A theme that has been live for a few years collects a lot of history:

- Ad and analytics tags
- Search engine verification tags
- Special logic for individual products
- Code snippets inserted by apps
- Entry points for support, loyalty, and referrals

I turn these into a checklist and mark each one to keep, replace, or retire. That time up front is almost always less than firefighting after launch.

## Protect your search traffic

**Keep URLs stable.** When one must change, add a 301 redirect to the closest matching page.

**Avoid redirect chains.** If A points to B and B later points to C, things get messy. Update older redirects to point straight to the final page.

**Check page structure.** Keep one clear main heading per page, complete product structured data, and alt text on images.

**Review robots rules.** A setting that blocked crawlers during testing can do serious damage if it goes live. AI search and ad platforms have their own crawlers too, so make sure those aren't blocked by accident.

**Fix broken internal links.** One dead link in the header or footer appears on every page of the site.

## Protect your ad data

If ad performance drops across every channel right after a redesign, inspect tracking before changing your campaigns.

- Were manually added tags carried over from the old theme?
- Do product views, add to cart, checkout, and purchase events all fire?
- Is any event counted twice?
- Are order value and currency correct?

Reporting purchases through Shopify's official channel apps or Customer Events pixels is more reliable than scattering code through theme files.

## Migrate in stages and test first

For large volumes of pages or product data, I export and import with scripts and do a trial run in a development store. Before any bulk write, I preview exactly what will change.

## Launch checklist

- Key products work from browsing through purchase
- Discounts, gifts, and subscription prices are correct
- Old URLs redirect properly
- Sitemap and robots settings are right
- Ad conversion events are verified
- Contact form submissions arrive
- The old theme is kept as a fallback

> Avoid switching themes right before a major sale. Leave yourself time to monitor and fix.
