import React from "react";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

const RELEASE = { version: "4.0.5", date: "TODO: release date" };

const ITEMS = [
  { emoji: "💬", title: "Live Chat", text: "Chat between customers, sellers, delivery boys and the store, with photos, videos, voice and documents." },
  { emoji: "🤖", title: "AI Providers", text: "Connect OpenAI, Claude, Gemini or another provider and control how sellers use it." },
  { emoji: "✍️", title: "Write with AI", text: "Create product descriptions, promo codes and message templates in seconds." },
  { emoji: "🎬", title: "Scroll & Shop", text: "Sellers post short videos with their products attached. Customers watch, like, save, share and report them, and buy right from the video." },
];

const EARLIER = [
  "🏗️ Home Builder",
  "📄 Page Builder",
  "🧾 Advanced Tax",
  "💼 Seller Commission",
  "🎟️ Hidden & User-Specific Promo Codes",
  "🛵 Auto-Assign Delivery Boys",
  "🔐 Delivery OTP",
  "📦 Parcel Tracking",
  "📊 12 New Reports",
  "🧮 Redesigned POS",
  "✅ Setup Checklist & System Status",
  "📱 Flutter 3.50.1",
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
