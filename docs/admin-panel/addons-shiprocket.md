---
sidebar_position: 37
---

# Add-ons and Shiprocket

The Add-ons manager installs extra features as zip files. Shiprocket is the first add-on. It books courier shipments, waybills, labels and pickups, and shows live tracking.

This page is about the Add-ons manager. For the food add-ons that customers pick on an item, see [Addons](./addons.md).

## Before You Start

- The PHP `zip` extension must be on, and the `app/Modules` folder must be writable.

## Install an Add-on

Open **Settings → Integrations → Add-ons**.

![Add-ons](/img/admin-panel/addons_shiprocket.webp)

1. Under **Available add-ons**, click **Upload update** and choose the add-on zip.
2. Enter your purchase code when asked.
3. The add-on appears under **Installed add-ons** with the status **Running** and **Licence valid**.

Each installed add-on has a switch, and the buttons **Settings**, **Check licence**, **Change purchase code**, **Upload update** and **Uninstall**.

## Set Up Shiprocket

1. Open **Settings → Selling → Seller Setting** and find **Shiprocket configuration**.

   ![Seller Setting](/img/admin-panel/seller_setting_shiprocket.webp)

2. Choose a mode:
   - **Disable**: Shiprocket is off.
   - **Admin own Shiprocket**: the store uses its own Shiprocket account. Enter the Shiprocket API user details, then copy the webhook URL shown and paste it into your Shiprocket account.
   - **Seller own Shiprocket**: each seller connects their own Shiprocket account in the Seller Panel.
3. Click **Update**.

Order status then follows the courier through the webhook and a scheduled sync. The sync needs the [cron job](./cron-jobs.md).

## Courier Charges for a City

When Shiprocket is installed, running and not set to **Disable**, a city can use courier charges as its delivery method.

1. Open **Cities** and edit a city.
2. In **Delivery charges**, choose **Courier charges (Shiprocket)**.

- At checkout, only the cheapest courier's rate is charged. The city's fixed, per km and range wise charges are not added.
- The city's **Fixed charge** applies instead when Shiprocket is off, no courier serves the customer's pincode, or the seller has no pickup pincode.
- The city's minimum amount for free delivery still applies.

## Support

For assistance, contact our support team:

- **Email:** support@wrteam.in
- **Website:** [https://wrteam.in](https://wrteam.in)
- **Support Hours:** Monday to Friday, 9:00 AM to 6:00 PM IST (GMT +5:30)
