---
sidebar_position: 29
---

# Realtime Settings

Realtime settings decide how live messages and alerts, such as live chat and order offers for delivery boys, reach the apps.

Open **Settings → Communication → Realtime Settings**.

![Realtime Settings](/img/admin-panel/realtime_settings.webp)

1. Choose the **Realtime driver**: **Reverb (Self Hosted)** or **Pusher (Cloud)**. Only the selected driver is used.
2. For **Pusher**, open your Pusher Channels app, go to **App Keys**, and enter **App ID**, **App Key**, **App Secret** and **Cluster**.
3. Click **Update**.

Saving here does not send anything on its own. Pusher also needs the `pusher/pusher-php-server` package installed on the server, so ask your developer if it is missing.

## Support

For assistance, contact our support team:

- **Email:** support@wrteam.in
- **Website:** [https://wrteam.in](https://wrteam.in)
- **Support Hours:** Monday to Friday, 9:00 AM to 6:00 PM IST (GMT +5:30)
