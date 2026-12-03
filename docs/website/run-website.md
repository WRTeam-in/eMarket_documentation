---
sidebar_position: 7
---

# Run Website

This guide provides instructions on how to open and run the eMarket website locally.

## How to open and run eMarket Website?

1. Open your project in VS Code or any code editor you prefer.

2. Open the terminal and change your current directory path to the folder that contains the `package.json` file of your project:

   ![Change Path](/img/website/images/nextjs-change-path.webp)

3. Install all the dependencies by running the following command in your terminal:

   ```bash
   npm install
   ```

   ![Install Dependencies](/img/website/images/nextjs-install-dep.webp)

4. To run the website on your localhost, execute the following command:

   ```bash
   npm run dev
   ```

   ![Run Locally](/img/website/images/nextjs-run-locally.webp)

5. To create a build folder for your project, run:

   ```bash
   npm run build
   ```

   The build is created in the `out` folder when `NEXT_PUBLIC_SEO` is not `"true"`, and in the `.next/standalone/` folder when it is `"true"`.

   ![Build Folder](/img/website/images/nextjs-build-folder.webp)
