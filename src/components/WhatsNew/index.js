import React from "react";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

const RELEASE = { version: "4.0.5", date: "24 Dec 2026" };

const ITEMS = [
  { emoji: "💬", title: "Live Chat", text: "Chat between customers, sellers, delivery boys and the store, with photos, videos, voice and documents." },
  { emoji: "🎬", title: "Scroll & Shop", text: "Sellers post short videos with their products attached. Customers watch, like, save, share and report them, and buy right from the video." },
  { emoji: "🎡", title: "Spin the Wheel & Scratch Cards", text: "Spin the Wheel and Scratch Cards for customers in the Customer App." },
  { emoji: "💰", title: "Wallet Cashback Promo Codes", text: "Promo codes that give customers cashback in their wallet." },
  { emoji: "🔔", title: "Stock, Price & Cart Alerts", text: "Back-in-stock alerts, price-drop alerts and abandoned cart reminders." },
  { emoji: "🏪", title: "Seller Store Pages", text: "Seller store pages in the Customer App and on the Website." },
  { emoji: "🛵", title: "Rider Management", text: "Rider selection, bulk assignment, cash settlement and live tracking." },
  { emoji: "🧭", title: "My Route", text: "A route page with a live map in the Delivery Boy Panel, plus suggested order groups." },
  { emoji: "🤖", title: "AI Providers", text: "Connect OpenAI, Claude, Gemini or another provider and control how sellers use it." },
  { emoji: "✍️", title: "Write with AI", text: "Create product descriptions, promo codes and message templates in seconds." },
  { emoji: "🚚", title: "Shiprocket Add-on", text: "Shiprocket add-on and a new Add-on Manager in the Admin and Seller Panels." },
  { emoji: "🛡️", title: "Zone Super Admin", text: "An Admin Panel role with zone-only access." },
  { emoji: "📊", title: "Reports & Dashboards", text: "Reports Overview, scheduled email reports, saved views and custom dashboards." },
];

const EARLIER = [
  "🏗️ Home Builder",
  "📄 Page Builder",
  "🧾 Advanced Tax",
  "🔐 Delivery OTP",
  "🧮 Redesigned POS",
  "📍 Live Delivery Tracking",
  "🗺️ OpenStreetMap Support",
  "🧾 One-Screen Cart & Checkout",
  "🎙️ Multi-Product Voice Search",
  "✨ Liquid Glass on iOS 26",
  "⚡ Quick Delivery (15 & 30 min)",
  "🍔 Food Delivery Module",
  "🎨 Module-Wise Theme Colors",
  "🛠️ Seller-Level Attributes",
  "🖼️ WebP Images",
  "🥗 Veg / Non-Veg Fields",
  "🌐 Social Media Links",
  "⚠️ Seller Migration Alerts",
];

export default function WhatsNew() {
  return (
    <section className={styles.panel}>
      <header className={styles.header}>
        <h2 className={styles.heading}>✨ What's New</h2>
        <span className={styles.badge}>
          v{RELEASE.version} · {RELEASE.date}
        </span>
        <Link className={styles.link} to="/docs/changelog/version-history">
          Full changelog →
        </Link>
      </header>

      <ul className={styles.list}>
        {ITEMS.map((item) => (
          <li key={item.title} className={styles.item}>
            <span className={styles.emoji} aria-hidden="true">
              {item.emoji}
            </span>
            <span>
              <strong className={styles.title}>{item.title}</strong>
              <span className={styles.text}>{item.text}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className={styles.earlier}>
        <span className={styles.earlierLabel}>Earlier highlights</span>
        {EARLIER.map((label) => (
          <span key={label} className={styles.chip}>
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}