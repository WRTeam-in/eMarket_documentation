---
sidebar_position: 13
---

# AI Settings

Connect OpenAI, Claude, Gemini or another AI provider and control how sellers use it. eMarket uses the selected AI service for chat reply suggestions, blog writing, translations and AI prompts.

Open **Settings → Communication → AI Settings**.

![AI Settings](/img/admin-panel/ai_settings.webp)

## Available Providers

- OpenAI
- Anthropic Claude
- Google Gemini
- Groq
- DeepSeek
- xAI Grok
- Mistral AI
- OpenRouter
- Together AI
- Custom (OpenAI-compatible), for any other service that speaks the OpenAI API

Each provider keeps its own key and model. Only one provider is in use at a time.

## Set Up a Provider

1. Open **Settings → Communication → AI Settings**.
2. Click **Configure** next to the provider you want and enter its API key.
3. Turn on the switch next to that provider. It is marked **Active**.
4. Make sure the **Enabled** switch at the top of the page is on.

If you used a Gemini key in an older version, it keeps working under **Google Gemini**.

## Write with AI

Use **Write with AI** to create product descriptions, promo codes and message templates in seconds. It is available in the Admin Panel and the Seller Panel.

## Seller Access

Use the **Seller AI access** card on the same page to choose where sellers may use AI and how much.

![Seller AI access](/img/admin-panel/ai_settings_sellers.webp)

| Setting | What it does |
| :--- | :--- |
| **Allow sellers to use AI** | When off, sellers see no AI buttons in the Seller Panel. |
| **AI in chat** | Suggested replies, summaries and "improve my message" in the seller's chats. |
| **AI in product add / edit** | Write description, SEO and tags, and translate product fields. |

Each setting has a **Monthly token limit per seller**. Limits are counted per seller per calendar month and shared by the seller's staff. Leave a limit empty for no limit. The **Top sellers this month** list shows each store's calls and tokens used.

Click **Save** to apply.

## Using a Local Ollama Server

To connect a local Ollama server, add this line to your `.env` file:

```ini
AI_ALLOW_INTERNAL_BASE_URL=true
```

## Support

For assistance with AI settings, contact our support team:

- **Email:** support@wrteam.in
- **Website:** [https://wrteam.in](https://wrteam.in)
- **Support Hours:** Monday to Friday, 9:00 AM to 6:00 PM IST (GMT +5:30)
