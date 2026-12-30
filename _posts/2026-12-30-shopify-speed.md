---
title: "Slow Shopify store? The 5 places I check first"
date: 2026-12-30 06:50:00 +0000
categories: [Growth]
description: "You paid for the click, but the shopper left before the page loaded. Here's how I investigate slow loading on Shopify."
seo_title: "Slow Shopify Store? 5 Things to Check First"
image: /assets/og/shopify-speed.png
services: [shopify-speed-optimization]
related: [apps-or-custom, sale-landing-page, redesign-migration]
minutes: 4
cover: b
cover_text: Speed
---

The cost of a slow store is hard to see. A shopper clicks your ad, stares at a blank screen for a few seconds, and leaves. All you see is another bounce.

The metric I watch most closely is **Largest Contentful Paint (LCP)**, roughly how long the biggest element on the page takes to appear. Google considers 2.5 seconds or less good. On most store homepages, that element is the hero image.

## 1. The hero image is lazy-loaded

Lazy loading waits to download an image until it's near the viewport. That's great further down the page, but on the hero image it delays the very thing shoppers are waiting for.

Load the hero image immediately and give it high priority. In a slideshow, only the first slide needs this treatment.

## 2. Image sizes don't match the device

Sending a 3,000-pixel-wide original to a phone wastes data and time. Shopify's image CDN can serve different widths, and the theme should let the browser pick the right one.

Go too small, though, and images look blurry on high-resolution screens. The right balance depends on the size at which each image is actually displayed.

## 3. A heavy autoplay video sits at the top

Video is engaging but expensive. A safer pattern is to show a lightweight poster image first and load the video after the main content. On mobile, a still image may be the better choice.

## 4. Too many apps and tracking scripts

Reviews, pop-ups, chat, recommendations, and ad pixels all add code. Some apps leave code in your theme even after you uninstall them. It's also worth asking [whether each app is still needed](/blog/2026/12/apps-or-custom.html).

I list every third-party script on the page and ask:

- Is it still in use? If not, remove it completely.
- Is it needed on every page? Load it only where it's used.
- Does it need to load right away? Chat and reviews can usually wait.

## 5. The layout jumps while loading

Images without reserved space, late-loading fonts, and banners that suddenly appear all push content around and cause mis-taps. Setting image dimensions and reserving space for dynamic content fixes most of this.

## Measuring the results

A single test score can swing a lot. I prefer the web performance reports in the Shopify admin or real-user data in Google Search Console, compared week over week.

> Speed work should protect what your store needs. Cutting an important marketing tool to chase a score rarely pays off.

To start on your own, remove apps you no longer use and check whether your first homepage image is oversized. If you'd rather hand it off, take a look at my [Shopify speed optimization service](/services/shopify-speed-optimization/).
