---
sidebar_position: 31
---

# Cron Jobs

One cron job runs every scheduled task in eMarket, every minute. Without it, cart reminders, stock alerts, scheduled reports, promo cashback, reward sync, scheduled page publishing, maintenance mode timing, Shiprocket tracking and the background sending of push, SMS and email do not work.

Open **Settings → System → Cron Jobs**.

![Cron Jobs](/img/admin-panel/cron_jobs.webp)

## Check the Status

The top of the page shows:

- **Cron status**: Active when the scheduler ran in the last minutes.
- **Queue driver**: for example `database`.
- **Pending jobs**: jobs waiting to be sent.
- **Failed jobs**: jobs that failed after every retry.

## Set It Up

Add one cron job that runs every minute. Choose the tab that matches your hosting: **SSH / Crontab**, **Hosting panel (command)** or **Hosting panel (PHP script)**. The page shows the exact line for your server, with a copy button. It looks like this:

```
* * * * * cd /path/to/project && php artisan schedule:run >> /dev/null 2>&1
```

Within two minutes of adding it, **Cron status** turns **Active**.

## Background Sending

For push, SMS and email to be sent in the background, set `QUEUE_CONNECTION=database` in your `.env` file.

A permanent **queue worker** is optional and recommended for busy stores. It sends push notifications, emails and SMS within seconds. The page shows the worker command and a Supervisor config to copy.

The **Scheduled tasks** list shows each task, how often it runs and when it runs next. Use **Run now** to run one task straight away.

## Support

For assistance, contact our support team:

- **Email:** support@wrteam.in
- **Website:** [https://wrteam.in](https://wrteam.in)
- **Support Hours:** Monday to Friday, 9:00 AM to 6:00 PM IST (GMT +5:30)
