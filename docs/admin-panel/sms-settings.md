---
sidebar_position: 27
---

# SMS Settings and SMS Templates

SMS is used for OTP codes and order, stock alert and cart reminder messages. Turn on one gateway, then edit the message texts.

## SMS Settings

Open **Settings → Communication → SMS Settings**.

![SMS Gateways & Methods Settings](/img/admin-panel/sms_settings.webp)

Four gateways are available: **Twilio**, **MSG91**, **Fast2SMS** and **2Factor**. Turn on **one**. Switching another one on turns this one off.

| Gateway | What to enter |
| :--- | :--- |
| **Twilio** | Account SID, Auth token (leave blank to keep the saved one) and the sender phone number. |
| **MSG91** | Auth key and Sender ID (DLT). |
| **Fast2SMS** | API key and Sender ID (DLT). |
| **2Factor** | API key and Sender ID (DLT). |

Click **Open the gateway console** under a gateway to find your keys. Click **Update** to save.

- **MSG91 and 2Factor** send DLT-registered templates only. Add the DLT template id to every SMS template (including the cart reminder and stock alert templates) and to the OTP template **before** switching the gateway on.
- **Fast2SMS**: with a DLT message id on an SMS template it uses the DLT route, otherwise it sends the text on the Quick route.

For Twilio step by step, see [Twilio Setting](./twilio-settings.md).

## SMS Templates

Open **Settings → Communication → SMS Templates**.

![SMS Templates](/img/admin-panel/sms_templates.webp)

- Search the list, then click the edit icon to change a message.
- Use the send icon to send a test SMS to yourself.
- Variables are written in square brackets, for example `[Customer Name]`, `[Order ID]` and `[Store Name]`. Keep them spelled exactly as in the original text.

## Support

For assistance, contact our support team:

- **Email:** support@wrteam.in
- **Website:** [https://wrteam.in](https://wrteam.in)
- **Support Hours:** Monday to Friday, 9:00 AM to 6:00 PM IST (GMT +5:30)
