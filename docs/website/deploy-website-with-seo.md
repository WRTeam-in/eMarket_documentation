---
sidebar_position: 10
title: Deploy Website With SEO
---

This guide explains how to deploy your eMarket web application with SEO support using Next.js on a VPS server.

:::warning
This is an advanced deployment option for users who have a VPS server and are familiar with Node.js, npm, and pm2. The instructions assume you're using a Debian-based Linux distribution.
:::

## Uploading Your Project

Before starting deployment, upload your project to the server:

1. Use an FTP client like [FileZilla](https://filezilla-project.org/download.php) to upload your project files to your server
2. Alternatively, use Git to clone your repository directly on the server

## Installing Node.js

Node.js can be installed using NVM (Node Version Manager) to easily manage multiple Node.js versions:

```
sudo apt install curl
curl https://raw.githubusercontent.com/creationix/nvm/master/install.sh | bash
source ~/.bashrc  # or restart your terminal
nvm install 20
```

Verify the installation with:

```
node -v
```

Then install PM2:

```
npm install pm2 -g
```

## Setting Up the Project

Make sure you have all the dependencies installed:

```
npm install
```

Set `NEXT_PUBLIC_SEO=true` in your `.env` file.

Build the production application:

```
npm run build
```

:::note
Always use `npm run build`, not `npx next build`. The npm command also creates the sitemap and the notification file.
:::

## Running with PM2

Start your application with PM2 using the `ecosystem.config.cjs` file included in the package. It runs the website as `egrocer-web` on port 8001:

```
pm2 start ecosystem.config.cjs
```

:::note
`ecosystem.config.cjs` runs 2 copies of the website so updates happen with zero downtime. This needs about 3 GB of free RAM. On a smaller VPS, open `ecosystem.config.cjs` and change `instances: 2` to `instances: 1`.
:::

Check if the PM2 process is running correctly:

```
pm2 ls
```

You should see your application in the list of running processes:

 ![Out Folder](/img/website/images/pm2_success.webp)

 If you see errors:

 ![Out Folder](/img/website/images/pm2_error.webp)

 Run `pm2 logs` to see detailed error messages.

 ## Managing PM2 Processes

 To restart a PM2 process:

 ```
 pm2 restart egrocer-web
 ```

 You can also use the process ID instead of the name (e.g., `pm2 restart 0`).

To delete a PM2 process:
    
```
pm2 delete egrocer-web
```

For more information, refer to the [official PM2 documentation](https://pm2.keymetrics.io/docs/usage/quick-start/).

## Updating the Website

To update to a new version:

1. Upload the new files to your server
2. Install the dependencies:

   ```
   npm install
   ```

3. Build the website:

   ```
   npm run build
   ```

4. Reload the website in PM2:

   ```
   pm2 reload egrocer-web
   ```

## Testing Your Deployment

After completing all steps:

1. Visit your website using your domain name
2. Verify that all pages load correctly with proper SEO metadata
3. Check that server-side rendering is working by viewing the page source
4. Test all functionality to ensure everything works as expected