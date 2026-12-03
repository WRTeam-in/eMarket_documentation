---
sidebar_position: 9
title: SEO For Web
---

Enabling SEO (Search Engine Optimization) for your eMarket web application requires a VPS server and additional configuration. This guide explains how to set it up.

:::warning
This section is for advanced users who have a VPS server and are familiar with Node.js, npm, and pm2. If you don't need SEO functionality, you can use the [Deployment Without SEO](/docs/website/deploy-website-without-seo) approach instead.
:::

## Enabling SEO Mode

To enable SEO for your web application:

1. Open the .env file in your project's root directory
2. Find the NEXT_PUBLIC_SEO variable
3. Set its value to "true"

 ![Out Folder](/img/website/images/make-SEO-true.webp)

## What changes when SEO is on

- Pages come from the server with the products, categories, blogs and policy text already inside, so Google can read them.
- Images are resized and optimized automatically.
- The website runs as a Node.js app on port 8001 (managed by PM2), not as plain files.
- Logged-in parts of the website (cart, wishlist, profile) still load in the browser, as before.

:::info Advanced (optional)
You can add these server settings to the `.env` file on your VPS. None of them are required. Restart PM2 after changing them.

- `SSR_CACHE_TTL` (default `300`): how many seconds to cache settings, theme and modules.
- `SSR_API_TIMEOUT_MS` (default `4000`): how long (in milliseconds) to wait for the Admin Panel API before falling back to loading the page in the browser.
- `SSR_PAGES` (default: all pages): a comma-separated list of pages that are allowed to render on the server. Remove a page from the list to turn server rendering off for it, without rebuilding.
:::

## Server Requirements

For SEO functionality, you'll need:

- A VPS (Virtual Private Server) with at least 3-4GB of free RAM
- SSH root access
- Node.js (version 20.9 or later) installed
- A Linux-based operating system (preferably Debian-based)

## SEO Benefits

Enabling SEO mode provides several advantages:

- Server-side rendering of pages for better search engine indexing
- Improved page load times for users
- Better handling of meta tags and structured data
- Support for social media preview cards
- Improved accessibility for users with slower connections

## SEO Best Practices

In addition to enabling the SEO mode, follow these best practices:

- Create descriptive, unique titles for each page
- Write compelling meta descriptions
- Use semantic HTML with proper heading structure
- Ensure your site has a valid sitemap.xml file
- Register your site with Google Search Console and Bing Webmaster Tools
- Implement structured data (schema.org) for rich snippets
- Optimize images with descriptive alt text and efficient formats
- Ensure your site is mobile-friendly
- Create high-quality, unique content
