---
sidebar_position: 13
---

# Chat

Live chat between customers, sellers, delivery boys and the store, with photos, videos, voice messages and documents. Open **Chat** in the sidebar to read and reply to conversations.

![Chat](/img/admin-panel/chat.webp)

## What You Can Do in Chat

- Send attachments: photos, videos, voice messages and documents.
- Edit and delete messages.
- See read ticks.
- Use topic tags on conversations (for example **Order status** or **Payment issue**).
- Use AI reply suggestions.
- Search conversations by name, email, phone or order.
- Filter the list, for example **All**, **Support** or **Customers**.
- Start a conversation with **New chat**.

Order chats become **Read-only** a set number of days after delivery (see **Chat Settings** below).

TODO: explain the **Top complaints** and **Summarise** buttons.

## Chat Settings

Open **Settings → Communication → Chat Settings**.

![Chat Settings](/img/admin-panel/chat_settings.webp)

### Who Can Chat With Whom

Turn each switch on or off:

| Setting | What it allows |
| :--- | :--- |
| **Chat** | Support chats between the store and customers, sellers and delivery boys. |
| **Customer and seller** | Chat about an order, started from the order page. |
| **Customer and delivery boy** | Chat while the delivery boy is bringing the order. |
| **Seller and delivery boy** | Chat about picking up an order. Sellers and their own delivery boys can chat at any time. |

### Messages and AI

- **Images in messages**: allows JPG, PNG or WebP images up to 5 MB.
- **AI reply suggestions**: suggests, improves and summarises replies for admins, sellers and delivery boys. Suggestions are never sent automatically.
- **Order chats stay open after delivery (days)**: customer and seller can still write this many days after the items are delivered. Then the chat becomes read-only.

### Contact Details in Chat

For each kind of user (Admin, Seller, Delivery Boy, Customer), choose whether the other person's email and mobile number show in the chat header: **Show**, **Masked** or **Hide**. Masked shows only part of it, for example `+91 98*****210` or `so****@gmail.com`.

Click **Update** to save.

## Attachment Upload Limits

To allow large chat attachments, set these PHP values:

```ini
upload_max_filesize = 20M
post_max_size = 210M
```

Give the web server the same allowance (on Nginx, `client_max_body_size`). See [PHP INI Settings](./php-ini-settings.md).

## Support

For assistance with chat, contact our support team:

- **Email:** support@wrteam.in
- **Website:** [https://wrteam.in](https://wrteam.in)
- **Support Hours:** Monday to Friday, 9:00 AM to 6:00 PM IST (GMT +5:30)
