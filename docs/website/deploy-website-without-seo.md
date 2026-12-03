---
sidebar_position: 8
title: Deploy Website Without SEO
---

## DNS record entry

DNS records are crucial because they translate your domain name into the correct server IP address, allowing users to access your website and services. Without proper DNS records, your domain won’t function as intended online.

[Hostinger reference for DNS entry](https://support.hostinger.com/en/articles/4468886-how-to-manage-a-records)

# Deploy Website

Learn how to deploy the eMarket website to a production server.

## How to deploy website on server?

1. With `NEXT_PUBLIC_SEO` not set to `"true"`, the command `npm run build` will create an optimized version of your web application in the `out` folder. After the process completes, navigate to the `out` folder and upload these files to your live server (only upload files from the out folder).

   ![Out Folder](/img/website/images/nextjs-out-folder.webp)

   - Make sure `NEXT_PUBLIC_SEO=false` is set in your `.env` file before you run `npm run build`.
   - Upload what is **inside** the `out` folder, not the `out` folder itself.
   - The `out` folder contains a hidden `.htaccess` file. Turn on "show hidden files" in cPanel or your FTP client so it gets uploaded too. Without it, pages show a 404 error when you refresh them. See [.htaccess Configuration](./htaccess-configuration.md).
   - The build also creates `sitemap.xml` and `firebase-messaging-sw.js` (needed for notifications) automatically. You don't need to do anything by hand.

:::tip
If you encounter any deployment-related problems, you can follow the official Next.js deployment documentation: [Next.js Deployment](https://nextjs.org/docs/pages/building-your-application/deploying)
:::
