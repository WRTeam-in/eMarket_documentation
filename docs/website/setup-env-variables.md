---
sidebar_position: 4
---

# Setup Environment Variables

This guide will show you how to configure environment variables for the eMarket website.

## How to setup environment variables?

1. Open the `.env` file in your project root directory and fill in all the required values. Make sure the last slash should not be added in the admin panel URL.

![Environment Variables Setup](/img/website/images/change-dotenv-file.webp)

Ensure that all the API endpoints and configuration values are properly set in this file for the website to function correctly.

:::tip
Do not add a slash (/) at the end of any URL.
:::

## What each setting means

| Setting | What to put | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Your Admin Panel URL | `https://admin.yourdomain.com` |
| `NEXT_PUBLIC_API_SUBURL` | Keep as is | `/customer` |
| `NEXT_PUBLIC_BASE_URL` | Your website URL (used for the sitemap and share links) | `https://yourdomain.com` |
| `NEXT_PUBLIC_WEB_NAME` | Your store name, shown in page titles | `eMarket` |
| `NEXT_PUBLIC_MAP_API` | Your Google Maps API key (used for the address picker and live order tracking) | |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID`, `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` | Values from Firebase. See [Firebase Setup](./firebase-setup.md) | |
| `NEXT_PUBLIC_FIREBASE_VAPID_KEY` | Your Firebase web push key. Needed for browser notifications. See [Firebase Setup](./firebase-setup.md) | |
| `NEXT_PUBLIC_DEFAULT_COUNTRY_CODE` | The 2-letter country code for the phone number field | `in` |
| `NEXT_PUBLIC_COUNTRY_DIAL_CODE` | The default phone dial code | `+91` |
| `NEXT_PUBLIC_DEMO_MODE` | `"true"` only for a demo site. If the Admin Panel has a demo mode setting, that setting is used instead | `false` |
| `NEXT_PUBLIC_DEMO_LOGIN_NO` / `NEXT_PUBLIC_DEMO_OTP` | The demo login number and OTP (only used in demo mode) | |
| `NEXT_PUBLIC_SEO` | `"true"` = VPS with SEO, `"false"` = normal hosting. See [Deploy Website Without SEO](./deploy-website-without-seo.md) and [Deploy Website With SEO](./deploy-website-with-seo.md) | `false` |
| `NEXT_PUBLIC_META_TITLE` / `NEXT_PUBLIC_META_DESCRIPTION` / `NEXT_PUBLIC_META_KEYWORDS` | The default SEO title, description and keywords for search engines | |

### New in this version

| Setting | What to put | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Your Google Tag Manager ID. Leave it empty if you don't want tracking. Add Google Analytics (GA4), Meta Pixel and other tracking as tags inside Google Tag Manager, not in `.env`. | `GTM-XXXXXXX` |
| `NEXT_PUBLIC_COOKIE_CONSENT` | `"true"` shows a cookie Accept/Reject banner to visitors (Google Consent Mode). Works only when `NEXT_PUBLIC_GTM_ID` is set. | `true` or `false` |

:::warning
Everything in `.env` is visible in the browser. Never put passwords or secret keys here.
:::

:::note
After changing `.env`, restart `npm run dev`. For a live site, run `npm run build` again and re-upload the files.
:::
