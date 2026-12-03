import React from "react";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

const RELEASE = { version: "4.0.4", date: "2 Dec 2026" };

const ITEMS = [
  { emoji: "🏗️", title: "Home Builder", text: "Drag-and-drop, module-wise home pages with category tabs, templates, scheduling, live preview, header themes and module colours." },
  { emoji: "📄", title: "Page Builder", text: "Custom landing pages with banners, sliders, product rows, category tiles and seller tiles." },
  { emoji: "🧾", title: "Advanced Tax", text: "Address-based tax with itemised breakdowns and configurable tax titles on invoices, receipts and POS." },
  { emoji: "💼", title: "Seller Commission", text: "Commission set per seller and per seller category, fixed when the order is placed." },
  { emoji: "🎟️", title: "Hidden & User-Specific Promo Codes", text: "Promo codes that stay hidden or work only for chosen customers." },
  { emoji: "🛵", title: "Auto-Assign Delivery Boys", text: "Orders go to delivery boys automatically, based on your assignment logic." },
  { emoji: "🔐", title: "Delivery OTP", text: "Customers confirm delivery with an OTP, which they can regenerate." },
  { emoji: "📦", title: "Parcel Tracking", text: "Courier name, tracking number and tracking link for parcel deliveries." },
  { emoji: "📊", title: "12 New Reports", text: "Seller filters, KPIs, charts and CSV export in the Admin Panel." },
  { emoji: "🧮", title: "Redesigned POS", text: "Barcode scanning, keyboard shortcuts, cash registers, returns and reports, on any screen size." },
  { emoji: "✅", title: "Setup Checklist & System Status", text: "Track setup progress and check server health from the Admin Panel." },
  { emoji: "📱", title: "Flutter 3.50.1", text: "Customer App and Partner App upgraded to Flutter 3.50.1, Kotlin 2.4.21 and Android Gradle 9.1.1." },
];

const EARLIER = [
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
