---
sidebar_position: 1
---

# Changelog

This page lists all released versions of the eMarket platform with release dates and key changes. For the Flutter, Kotlin, AGP, Gradle and JDK versions each release needs, see the [Version Compatibility Table](./version-compatibility.md).

## Version 4.0.5 - TODO: release date

- <span class="label label-added">ADDED</span> Chat between customers, sellers, delivery boys and the store, with attachments, edit and delete, read ticks, topic tags and AI reply suggestions (Admin Panel, Seller Panel, Delivery Boy Panel, Customer App, Partner App)
- <span class="label label-added">ADDED</span> AI providers (OpenAI, Claude, Gemini, Groq, DeepSeek, xAI, Mistral and others) and Write with AI for products, promo codes and templates (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Scroll & Shop (short videos linked to products) and product videos, with likes, views, reports, saved list and share links (Admin Panel, Seller Panel, Website, Customer App)
- <span class="label label-added">ADDED</span> Variant-wise product videos (Admin Panel, Seller Panel, Website, Customer App)
- <span class="label label-added">ADDED</span> Spin the wheel and scratch card campaigns, and wallet cashback promo codes (Admin Panel, Customer App)
- <span class="label label-added">ADDED</span> Stock alerts for back in stock and price drop, and abandoned cart reminders by push, SMS and email (Admin Panel, Customer App)
- <span class="label label-added">ADDED</span> SMS gateways (Twilio, MSG91, Fast2SMS, 2Factor) and SMS templates with variables (Admin Panel, Customer App)
- <span class="label label-added">ADDED</span> Shiprocket add-on and add-on manager (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Courier charges (Shiprocket) as a city delivery method, with the city's Fixed charge as automatic fallback (Admin Panel, Customer App)
- <span class="label label-added">ADDED</span> Seller-wise invoices for orders with several sellers, business details on invoices and POS bills, invoice and return invoice numbering, and a POS tax summary switch (Admin Panel, Seller Panel, Customer App)
- <span class="label label-added">ADDED</span> One combined PDF for the invoices or delivery receipts of selected orders, and direct Print for invoices and receipts (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-added">ADDED</span> Zone Super Admins who manage only their own zones (Admin Panel)
- <span class="label label-added">ADDED</span> Admin and seller activity logs, including sign-ins, and a Clear Logs button (older than 90 / 30 / 7 days, or everything) for the main Super Admin and the store owner (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Scheduled reports: any of the 12 reports and commission emailed on a repeating schedule to several people (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Cron Jobs, Database Backup, Notification Settings and Maintenance Mode pages (Admin Panel)
- <span class="label label-added">ADDED</span> Quick search (Cmd+K / Ctrl+K), saved list views, order staff notes, inline stock editing, low stock alerts, draft autosave, dashboard customisation and Reports overview (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> On going / Completed / All filter (plus Out for delivery for the admin) and status chips on order lists, and bulk status change for sellers (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Dispatch tools: rider column and filter, bulk assign, rider picker showing duty, load, cash and distance, settling rider cash from the profile or list, and live tracking with stop order and arrival time for several orders, with a Google Maps billing warning on the Map Provider setting (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Suggested order groups to assign nearby orders to one delivery boy (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Order handling: bulk invoice and delivery receipt downloads, new-order notice with chime, Prev / Next between orders, and a sticky status bar for sellers on phones (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Product review status with rejection reason and resubmit, estimated earnings on prices, getting-started checklist, translations grid editor and rating moderation (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Home and page builder effects: effect calendar, rocket fireworks, own moving image with paths, amount and two effects at once, an App / Tablet / Web switch on every effect, and the app's bottom menu and cart bar in the phone preview (Admin Panel, Seller Panel, Website, Customer App)
- <span class="label label-added">ADDED</span> Seasonal themes (Diwali, Holi, Christmas, Eid, New Year, Independence Day) in one click, a button animation (pulse, bounce, shake, wiggle, heartbeat, glow, float) for Shop now and cart buttons, and a Trending now flag on best-selling products (Admin Panel, Seller Panel, Website, Customer App)
- <span class="label label-added">ADDED</span> Membership button in the Home Builder phone and tablet preview, with the header's button animation (Admin Panel, Customer App)
- <span class="label label-added">ADDED</span> Panel app icon, install name and link preview from the Store Settings logo and app name (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-improved">IMPROVED</span> New side menu with sections, pinned items, search and count badges, and one Settings hub with breadcrumbs, evenly spaced settings cards, a bottom menu, a simpler top bar on phones, and Back returning to the same scroll position (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-improved">IMPROVED</span> Lists with export, bulk actions, server search, empty states, undo, and error with retry (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Clearer withdrawal, finance and order lists (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Reward chances are now set in percent instead of weights (Admin Panel)
- <span class="label label-improved">IMPROVED</span> Spin the wheel "market stall" design coloured from the module palette or one fixed colour, with editable part and segment colours, spin / deal tag / button animations, rim styles, and a mobile / tablet / website, light / dark preview (Admin Panel, Customer App)
- <span class="label label-improved">IMPROVED</span> Spin the wheel floating button shown in the Home Builder phone preview (Admin Panel)
- <span class="label label-improved">IMPROVED</span> Support number with country code, and language tabs hidden when there is only one language (Admin Panel)
- <span class="label label-improved">IMPROVED</span> Admin, Seller and Delivery Boy panels can be signed in at the same time, with multi-tab sync (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-improved">IMPROVED</span> Arabic texts for chat, side menu, Scroll & Shop and stock alerts (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Demo mode: full access for one account only (Admin Panel)
- <span class="label label-improved">IMPROVED</span> One date format across the panels, server-side search on more lists, form dialogs that keep typed input, and a compact Seller column on Orders (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> More filters: orders by payment method and zone, customers by status and join date, riders by duty and city, fund transfers by rider and date (Admin Panel)
- <span class="label label-improved">IMPROVED</span> One shared page per feature for the three panels (orders, catalog, delivery fleet, cash, withdrawals, reports, users and roles) that shows what each panel and permission allows (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-improved">IMPROVED</span> Drag to reorder uploaded product images, and a clear remove button on image thumbnails (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Remove button for the promo code image (Admin Panel)
- <span class="label label-improved">IMPROVED</span> Crop popup for uploads that need a square image: products, categories, promo codes, SEO and popup offer (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Generate All Variants now creates every combination, even with values already ticked (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Product form with the category dropdown shown as a tree with bold parents, and a divider between variant videos and images (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Manage Products shows one card per product with its price range and a popup of all variants (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Store notification type that opens a store page in the apps (Admin Panel, Customer App, Website)
- <span class="label label-improved">IMPROVED</span> One card per row in grid views on screens under 475 px (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-improved">IMPROVED</span> Customer Wallet, Send Email and Send Notification no longer load every customer with the list (Admin Panel)
- <span class="label label-improved">IMPROVED</span> Chat unread count shown as 99+ in the header, like other badges (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-improved">IMPROVED</span> Smooth light / dark switch: the new theme grows in a circle from the toggle button (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-updated">UPDATED</span> Scroll & Shop is the new name for Reels in all text (Admin Panel, Seller Panel, Customer App, Website)
- <span class="label label-fixed">FIXED</span> Orders: orders with several sellers showing only one, duplicate payments missing from refunds, orders marked Out For Delivery or Delivered with no delivery partner, parcel tracking or Shiprocket shipment, payable amount shown as 0, and opening an order of another module sending you back (Admin Panel, Seller Panel)
- <span class="label label-fixed">FIXED</span> Chat, notifications and cart reminders: missing chat menus, seller chat sent to the admin login, attachment errors staying on screen, blank space beside photos, chat tone options missing on phones, cart reminders never sent, and Write with AI refused in the seller app (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-fixed">FIXED</span> Dashboard and reports: revenue and order totals counting unpaid Payment Pending orders, the Products card counting variants, charts leaving out Picked Up orders, sold out and low stock counts not matching Stock Management, COD counted as collected before delivery (new To be collected figure), net revenue and profit now including add-on money, promo report listing one coupon several times, POS reports repeating the same orders in every module, and the Pending Orders trend shown in red when it went down (Admin Panel, Seller Panel)
- <span class="label label-fixed">FIXED</span> Products: cloned products losing images, no message while videos upload, removed variants staying selected, missing product video box, Product Requests page loading every product, and product description invisible in dark theme (Admin Panel, Seller Panel)
- <span class="label label-fixed">FIXED</span> Promo codes and rewards: promo edit failing with "The image must be a file", the same promo code created twice, spin the wheel campaigns not saving, wrong Activity status, prize colours changing, winner and spins limits, and Rewards pages loading forever or showing untranslated Arabic (Admin Panel)
- <span class="label label-fixed">FIXED</span> Home Builder and Page Builder: page content showing through the header in the preview, header effect lost after reload, cards touching on narrow screens, wrong label on the moving image box, and the subscription name box empty after reload (Admin Panel)
- <span class="label label-fixed">FIXED</span> Delivery boys and abandoned carts: rider ID proof and document uploads, rider page permissions, the rider availability column, and new cart items missing from the Abandoned Carts list (Admin Panel)
- <span class="label label-fixed">FIXED</span> Panels: dark theme, right-to-left layout, phone layouts, form validation errors, lists stuck loading, wrong menu permissions, search and filters kept after logging out, icons and badges out of line, blank page after uploading a new build, language JSON not saving, Manage SMS Templates search, and the update error "permission already exists" (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-fixed">FIXED</span> System: System Updater never offering a new version (Admin Panel)
- <span class="label label-fixed">SECURITY</span> AI requests go only through eMarket, zone limits apply to figures and users, and demo mode blocks exports and database downloads (Admin Panel, Backend)

### Update to 4.0.5

TODO: update steps 1 to 6

7. Clear the cache, then turn maintenance mode off.

After updating:

- Invoice numbering, business details on invoices, rewards, product videos and Scroll & Shop start switched off.
- Give custom admin and seller roles the new permissions they need (chat, AI settings, store pages, rewards, Scroll & Shop, stock alerts, add-ons).

## Version 4.0.4 - 2 December 2026

- <span class="label label-added">ADDED</span> Home Builder with drag-and-drop module-wise home page creation, category tabs, templates, scheduling, live preview, header themes and module colours (Admin Panel, Website, Customer App)
- <span class="label label-added">ADDED</span> Page Builder for creating custom landing pages with banners, sliders, product rows, category tiles and seller tiles (Admin Panel, Website, Customer App)
- <span class="label label-added">ADDED</span> Advanced tax system with address-based tax calculation and itemised tax breakdown (Admin Panel, Seller Panel, Customer App, Partner App)
- <span class="label label-added">ADDED</span> Configurable tax titles and values on invoices, receipts and POS invoices (Admin Panel, Seller Panel)
- <span class="label label-added">ADDED</span> Seller-wise and seller-category-wise commission configuration (Admin Panel, Partner App)
- <span class="label label-added">ADDED</span> Hidden promo codes and user-specific promo codes (Admin Panel, Customer App, Website)
- <span class="label label-added">ADDED</span> Automatic delivery boy assignment based on configured assignment logic (Admin Panel, Partner App)
- <span class="label label-added">ADDED</span> Delivery OTP verification with OTP regeneration (Admin Panel, Customer App, Partner App)
- <span class="label label-added">ADDED</span> External parcel tracking with courier name, tracking number and tracking link (Admin Panel, Customer App, Partner App)
- <span class="label label-added">ADDED</span> Seller category access control for all or selected categories (Admin Panel, Partner App)
- <span class="label label-added">ADDED</span> 12 new reports with seller filters, KPIs, charts and CSV export (Admin Panel)
- <span class="label label-added">ADDED</span> System Status page, Setup Checklist and setup progress tracking (Admin Panel)
- <span class="label label-added">ADDED</span> Abandoned cart listing, Logs page with retention settings and demo mode with read-only panels (Admin Panel)
- <span class="label label-added">ADDED</span> Verified email and mobile number changes, and SMS OTP auto-fill support on Android (Customer App)
- <span class="label label-added">ADDED</span> Seller announcements and delivery receipt PDF generation (Admin Panel, Partner App)
- <span class="label label-improved">IMPROVED</span> POS with barcode scanning, keyboard shortcuts, cash registers, returns, tax management and reports, optimised for all screen sizes (Seller Panel)
- <span class="label label-improved">IMPROVED</span> Admin and Seller Panel redesign with new login pages, topic-wise Store Settings, single-page or stepper-based product forms, redesigned Payment Methods, Product Ratings and City pages (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Custom staff roles and user management for sellers, with individual report permissions for admin roles (Admin Panel, Seller Panel)
- <span class="label label-improved">IMPROVED</span> Seller and delivery boy registration workflows with approval, rejection reasons, blocking, resubmission, multiple city support and deleted sellers tab (Admin Panel, Seller Panel, Partner App, Website)
- <span class="label label-improved">IMPROVED</span> Shared UI components and improved mobile readability across order and notification pages (Admin Panel, Seller Panel, Delivery Boy Panel)
- <span class="label label-improved">IMPROVED</span> Notifications for deleted orders (Admin Panel)
- <span class="label label-improved">IMPROVED</span> API and dashboard performance through lookup caching and database indexing (Backend)
- <span class="label label-improved">IMPROVED</span> Seller commission applied consistently across all modules and fixed at the time of order placement (Backend)
- <span class="label label-improved">IMPROVED</span> Login and account security with Firebase token verification, OTP attempt limits and re-verification before account deletion (Customer App)
- <span class="label label-improved">IMPROVED</span> Account security with current password verification for email and password changes, 8-character rider password requirements and protected rider commission fields (Partner App)
- <span class="label label-improved">IMPROVED</span> File upload restrictions to images and PDF files up to 5 MB (Customer App, Partner App)
- <span class="label label-improved">IMPROVED</span> Paystack hosted checkout, iOS subscription purchase retry, App Store receipt verification and promo code re-validation at checkout (Customer App)
- <span class="label label-improved">IMPROVED</span> Forward-only order status updates, admin attributes in variant picker, translated error messages and account deletion confirmations (Partner App)
- <span class="label label-updated">UPDATED</span> Flutter upgraded to version 3.50.1 (Customer App, Partner App)
- <span class="label label-updated">UPDATED</span> TinyMCE upgraded to version 8.10.2 (Admin Panel)
- <span class="label label-updated">UPDATED</span> Material UI migration, new rich text editor, Android Gradle upgraded to version 9.1.1 and Kotlin to version 2.4.21 (Customer App, Partner App)
- <span class="label label-updated">UPDATED</span> Support for the new payment methods format (Customer App)
- <span class="label label-fixed">FIXED</span> Phone number leading zero, prescription image grouping, empty-screen crashes, seller phone display on old orders and form field limits (Customer App)
- <span class="label label-fixed">FIXED</span> Dark mode colours, attribute text display and stuck order status picker (Partner App)
- <span class="label label-fixed">SECURITY</span> Strengthened route protection across the system (Backend, Customer App, Partner App, Website)

## Version 4.0.3 - 3 November 2026

- <span class="label label-added">ADDED</span> Food item customisation directly from Quick View (Website)
- <span class="label label-updated">UPDATED</span> Laravel upgraded to version 13 (Admin Panel)
- <span class="label label-updated">UPDATED</span> Vue upgraded to version 3 and Vue Router to version 5.4.0 (Admin Panel)
- <span class="label label-updated">UPDATED</span> Front-end build system migrated from Laravel Mix to Vite (Admin Panel)
- <span class="label label-updated">UPDATED</span> Flutter upgraded to version 3.47.8 (Customer App, Partner App)
- <span class="label label-updated">UPDATED</span> Kotlin upgraded to version 2.4.0 and Android Gradle Plugin to version 9.1.0 (Partner App)
- <span class="label label-updated">UPDATED</span> Major dependencies upgraded, including Bootstrap 5.3, jQuery 4.0.0, Font Awesome 7.3.1, Firebase 13, ApexCharts 8.5.0, and DataTables 3.1.4 (Admin Panel)
- <span class="label label-improved">IMPROVED</span> Faster product browsing with instant Quick View and customisation access (Website)
- <span class="label label-improved">IMPROVED</span> Guest shopping experience with cart access without mandatory login (Customer App)
- <span class="label label-improved">IMPROVED</span> Razorpay payment verification for orders, wallet top-ups, and subscriptions (Customer App)
- <span class="label label-improved">IMPROVED</span> Android app performance through release build optimisation (Customer App, Partner App)
- <span class="label label-improved">IMPROVED</span> Server-side pagination across all APIs, loading one page at a time to improve performance and reduce memory usage on large datasets (Backend)
- <span class="label label-improved">IMPROVED</span> Added "Per Page" dropdown to remaining paginated listing pages, allowing users to choose the number of rows displayed (Admin Panel)
- <span class="label label-fixed">FIXED</span> Product display and cart issues when switching between modules (Website)
- <span class="label label-fixed">FIXED</span> Checkout delivery and pickup options not updating correctly after cart changes (Customer App)
- <span class="label label-fixed">FIXED</span> UI issues across Admin, Seller, and Delivery Boy panels (Admin Panel)
- <span class="label label-fixed">SECURITY</span> Strengthened route protection across the system (Backend)

## Version 4.0.2 - 22 October 2026

- <span class="label label-major">IMPORTANT</span> Before updating, put the site in maintenance mode if possible and take a full backup of your files and database.
- <span class="label label-major">IMPORTANT</span> Before clicking Update, delete php files inside the bootstrap/cache folder (packages.php, services.php).
- <span class="label label-major">IMPORTANT</span> Before clicking Update, upload and extract the provided vendor folder (vendor.zip) in your project root, and replace the existing vendor folder. This release upgrades Laravel to version 12 and the vendor folder is no longer included in the update package.
- <span class="label label-major">IMPORTANT</span> After the update finishes, open yourdomain.com/migration once to complete the database update, then clear the cache using the Clear Cache button.
- <span class="label label-added">ADDED</span> Real-time delivery boy location tracking on the map (Customer App)
- <span class="label label-added">ADDED</span> Multi-city service support for Delivery Boys (Admin Panel, Partner App)
- <span class="label label-added">ADDED</span> Abandoned Carts management (Seller Panel, Partner App)
- <span class="label label-added">ADDED</span> OpenStreetMap integration as an alternative map provider (Admin Panel, Customer App, Partner App)
- <span class="label label-added">ADDED</span> Arrival countdown for Quick Delivery orders (Customer App)
- <span class="label label-added">ADDED</span> Voice search for multiple products at once (Customer App)
- <span class="label label-added">ADDED</span> Product search directly from the home screen (Customer App)
- <span class="label label-added">ADDED</span> Similar product replacement for out-of-stock cart items (Customer App)
- <span class="label label-added">ADDED</span> Demo Mode with default credential management through Settings API (Admin Panel)
- <span class="label label-added">ADDED</span> Admin-wise and Seller-wise Delivery Boy management
- <span class="label label-added">ADDED</span> Date field type in custom Field options
- <span class="label label-added">ADDED</span> File upload option in Language Edit module (Admin Panel)
- <span class="label label-added">ADDED</span> House/Flat Number field in customer addresses (Customer App)
- <span class="label label-added">ADDED</span> Liquid Glass design support for iOS 26 and later (Customer App)
- <span class="label label-updated">UPDATED</span> Next.js upgraded to version 16.2.4 (Website)
- <span class="label label-updated">UPDATED</span> Laravel framework upgraded to version 12 for improved performance, security, and long-term support (Backend)
- <span class="label label-updated">UPDATED</span> Server-side rendering enabled when SEO is enabled on VPS deployments (Website)
- <span class="label label-improved">IMPROVED</span> Combined Cart and Checkout into a single screen (Customer App and Website)
- <span class="label label-improved">IMPROVED</span> Customer App state management migrated to Cubit using flutter_bloc (Customer App)
- <span class="label label-improved">IMPROVED</span> Centralized API communication through a shared Dio network client (Customer App)
- <span class="label label-improved">IMPROVED</span> Safer API data parsing to prevent crashes when server data is missing (Customer App)
- <span class="label label-improved">IMPROVED</span> Customer App code organization with a feature-based folder structure (Customer App)
- <span class="label label-improved">IMPROVED</span> Shared component for paginated lists (Customer App)
- <span class="label label-improved">IMPROVED</span> Deep link configuration centralized for Android and iOS (Customer App)
- <span class="label label-improved">IMPROVED</span> Unified map configuration supporting Google Maps and OpenStreetMap (Customer App)
- <span class="label label-improved">IMPROVED</span> API debugging logs and automated test coverage (Customer App)
- <span class="label label-improved">IMPROVED</span> Partner App location tracking reliability with fewer unnecessary server requests
- <span class="label label-improved">IMPROVED</span> Location update and timer cleanup during Partner App logout
- <span class="label label-improved">IMPROVED</span> Demo login credentials removed from release builds (Partner App)
- <span class="label label-improved">IMPROVED</span> Modern, consistent, and responsive UI across Admin, Seller, and Delivery Boy panels
- <span class="label label-improved">IMPROVED</span> Centralized theme colour management through Theme Settings
- <span class="label label-improved">IMPROVED</span> System-wide dark mode support
- <span class="label label-improved">IMPROVED</span> Arabic language support with proper RTL layouts
- <span class="label label-improved">IMPROVED</span> Responsive layouts for mobile, tablet, and desktop devices
- <span class="label label-improved">IMPROVED</span> Card and Table view options for listings, with saved view preferences
- <span class="label label-improved">IMPROVED</span> Dashboard with key metrics, order status icons, quick actions, stock alerts, top products, and top sellers
- <span class="label label-improved">IMPROVED</span> Order details page with a progress tracker, summary cards, and an actions panel
- <span class="label label-improved">IMPROVED</span> Header with consistent buttons, language selection, notification badges, sticky layout, and scrolling announcements
- <span class="label label-improved">IMPROVED</span> Notifications popup with type-specific icons, unread highlights, and Read All functionality
- <span class="label label-improved">IMPROVED</span> Category tree view with drag-and-drop reordering
- <span class="label label-improved">IMPROVED</span> Settings page with grouped cards and search functionality
- <span class="label label-improved">IMPROVED</span> Standardized Nunito typography, buttons, spacing, borders, and corner radii
- <span class="label label-improved">IMPROVED</span> Listing item counts and pagination information
- <span class="label label-improved">IMPROVED</span> Session handling to restore the previous page after logging in again
- <span class="label label-improved">IMPROVED</span> Text editor support for light and dark modes
- <span class="label label-improved">IMPROVED</span> Theme-based module icons and placeholder images for missing pictures
- <span class="label label-improved">IMPROVED</span> Browser cache handling to load the latest version after updates
- <span class="label label-fixed">REMOVED</span> Unused code, packages, and text keys (Customer App, Partner App)
- <span class="label label-fixed">FIXED</span> UI inconsistencies and usability issues across Admin, Seller, and Delivery Boy panels
- <span class="label label-fixed">FIXED</span> Error popups on Store Settings and Popup Offer pages
- <span class="label label-fixed">FIXED</span> Misaligned icons, compressed dropdowns, and inconsistent button heights

## Version 4.0.1 - 18 September 2026

- <span class="label label-added">ADDED</span> Quick Delivery options (15 and 30 minutes)
- <span class="label label-added">ADDED</span> Food Delivery module
- <span class="label label-added">ADDED</span> Seller-level Attribute and Custom Field management
- <span class="label label-added">ADDED</span> Module-wise theme color management
- <span class="label label-added">ADDED</span> WebP image support in the Admin Panel and Web App
- <span class="label label-added">ADDED</span> Social media icon management for the Website from the Admin Panel
- <span class="label label-added">ADDED</span> Seller warning for Global Attributes and Custom Fields before their removal in the next update
- <span class="label label-updated">UPDATED</span> App codebase upgraded to the latest Flutter version (3.47.2) (Customer App, Partner App)
- <span class="label label-improved">IMPROVED</span> category flow
- <span class="label label-improved">IMPROVED</span> veg and non veg moved to custom field
- <span class="label label-improved">IMPROVED</span> System performance and overall functionality
- <span class="label label-fixed">FIXED</span> Minor bugs and other issues

## Version 4.0.0 - 22 August 2026

- <span class="label label-added">ADDED</span> Migration eGrocer to eMarket (Whole new multi module system)
- <span class="label label-added">ADDED</span> eMarket eCommerce module with Grocery & Pharmacy support
- <span class="label label-added">ADDED</span> Custom fields for Products, Sellers, Customers, and Delivery Boys
- <span class="label label-added">ADDED</span> Custom Variant & Attribute management for products
- <span class="label label-added">ADDED</span> Dynamic Seller and Delivery Boy registration fields
- <span class="label label-updated">UPDATED</span> App UI and Website layout
- <span class="label label-updated">UPDATED</span> App and Web color management dynamically through Admin Panel
- <span class="label label-updated">UPDATED</span> Multi-Module management and configuration
- <span class="label label-updated">UPDATED</span> Prescription upload and validation for Pharmacy orders
- <span class="label label-updated">UPDATED</span> Prescription upload option in Pharmacy cart
- <span class="label label-updated">UPDATED</span> Seller registration and module selection flow
- <span class="label label-updated">UPDATED</span> Product cards, product listing, and search UI
- <span class="label label-updated">UPDATED</span> App codebase upgraded to Flutter 3.44.8 and java 25
- <span class="label label-improved">IMPROVED</span> Overall code structure and system performance
- <span class="label label-fixed">FIXED</span> Other improvements and minor bug fixes

## Version 3.0.3 - 8 July 2026

- <span class="label label-added">ADDED</span> Multi-Module support (Grocery & Pharmacy) across the system
- <span class="label label-added">ADDED</span> Prescription upload and validation for Pharmacy orders
- <span class="label label-added">ADDED</span> Prescription upload option in the Pharmacy module cart
- <span class="label label-added">ADDED</span> Module selection during seller registration
- <span class="label label-added">ADDED</span> Dynamic color management for Categories, Brands, and Countries
- <span class="label label-added">ADDED</span> Bulk delete functionality for Media and Products
- <span class="label label-updated">UPDATED</span> Home screen and Website layout
- <span class="label label-updated">UPDATED</span> Header, category pages, and module switching
- <span class="label label-updated">UPDATED</span> Seller registration flow and module management
- <span class="label label-updated">UPDATED</span> Module-wise data management and configuration
- <span class="label label-updated">UPDATED</span> App codebase upgraded to the latest Flutter version (3.44.0)(customer app, partner app)
- <span class="label label-improved">IMPROVED</span> Product cards, product listing, and search UI
- <span class="label label-fixed">FIXED</span> Other improvements and minor bug fixes

## Version 3.0.2.1 - 1 June 2026

- <span class="label label-updated">UPDATED</span> Major UI/UX improvements
- <span class="label label-updated">UPDATED</span> App codebase upgraded to the latest Flutter version (3.41.9)(customer app, partner app)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 3.0.2 - 22 May 2026

- <span class="label label-added">ADDED</span> DPO payment gateway integration for checkout, membership payment, and wallet recharge (admin panel, customer app, website)
- <span class="label label-added">ADDED</span> Popup offer banner scheduling with automatic start and end date management (admin panel, customer app, website)
- <span class="label label-added">ADDED</span> Delivery charge refundable/non-refundable setting option (admin panel)
- <span class="label label-added">ADDED</span> Margin/Profile portion in sales report analytics (admin panel)
- <span class="label label-improved">IMPROVED</span> Checkout billing UI and overall checkout experience (customer app, website)
- <span class="label label-improved">IMPROVED</span> Delivery boy return flow accuracy with enhanced statistics labels and tracking system (delivery boy panel, partner app (delivery boy))
- <span class="label label-updated">UPDATED</span> Complete admin panel UI redesign including dashboard, order listing, order detail page, theme colors, tables, templates, and overall component styling (admin panel)
- <span class="label label-fixed">FIXED</span> Other improvements, optimizations, and minor bug fixes

## Version 3.0.1 - 20 Apr 2026

- <span class="label label-added">ADDED</span> Commission Reports functionality (admin panel)
- <span class="label label-added">ADDED</span> Delivery Boy salary management page (admin panel, delivery boy panel, partner app (delivery boy))
- <span class="label label-added">ADDED</span> Purchase price field in product form (admin panel, seller panel, partner app)
- <span class="label label-added">ADDED</span> Image upload support in TinyMCE editor (admin panel)
- <span class="label label-added">ADDED</span> Admin can now cancel individual order items (admin panel, partner app)
- <span class="label label-improved">IMPROVED</span> Payment gateway testing and performance enhancements (system)
- <span class="label label-improved">IMPROVED</span> Notification redirection handling (customer app, partner app, partner app (delivery boy))
- <span class="label label-improved">IMPROVED</span> Additional charges calculation and structure (admin panel, customer app, website)
- <span class="label label-improved">IMPROVED</span> Cart notification system (system)
- <span class="label label-updated">UPDATED</span> Date format across the system (admin panel, website, customer app, partner app, partner app (delivery boy))
- <span class="label label-updated">UPDATED</span> App codebase upgraded to the latest Flutter version (3.41.7)(customer app, partner app)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 3.0.0 - 17 Mar 2026

- <span class="label label-added">ADDED</span> Full multi-language support. Previously only labels were translated, now data entries are also translatable across the (admin panel, website and customer app, seller app, seller panel, delivery boy panel)
- <span class="label label-added">ADDED</span> AI-powered automatic translation for multi-language data across the(admin panel, seller panel, delivery boy panel, seller app)
- <span class="label label-added">ADDED</span> Option to block delivery boys(admin panel)
- <span class="label label-added">ADDED</span> Add seller and delivery boy option to send notification
- <span class="label label-added">ADDED</span> Add thermal print for POS invoices with width setting
- <span class="label label-improved">IMPROVED</span> Category UI enhancements (customer app)
- <span class="label label-improved">IMPROVED</span> Performance improve (website)
- <span class="label label-improved">IMPROVED</span> Add missing fields in bulk upload and update products
- <span class="label label-updated">UPDATED</span> App codebase upgraded to the latest Flutter version (3.41.4)(customer app, partner app)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 2.1.4 - 26 Dec 2025

- <span class="label label-added">ADDED</span> Membership feature (eMarket Max) (admin panel, website and customer app)
- <span class="label label-added">ADDED</span> Delete user product requests (admin penal)
- <span class="label label-added">ADDED</span> “Only a few left” alert on product listing and detail pages(admin panel, website and customer app)
- <span class="label label-added">ADDED</span> Rating system enable/disable option(admin panel, website and customer app)
- <span class="label label-added">ADDED</span> Option for sellers to set 0% commission(admin panel)
- <span class="label label-added">ADDED</span> Recently visited products section(admin panel, website and customer app)
- <span class="label label-added">ADDED</span> Add block option for seller(admin panel)
- <span class="label label-added">ADDED</span> Added blog tags(admin panel, website)
- <span class="label label-fixed">FIXED</span> Blog UI issues and visual improvements(customer app, website)
- <span class="label label-improved">IMPROVED</span> Cache management during Product & Seller create form (admin panel)
- <span class="label label-improved">IMPROVED</span> Homepage UI enhancements(website)
- <span class="label label-updated">UPDATED</span> App codebase upgraded to the latest Flutter version (3.38.5)(customer app, partner app)

## Version 2.1.3 - 12 Nov 2025

- <span class="label label-added">ADDED</span> Blogs module added with SEO
- <span class="label label-added">ADDED</span> Time slot enable/disable option with date hide/show control
- <span class="label label-added">ADDED</span> On/Off setting for doorstep delivery
- <span class="label label-added">ADDED</span> Product request option from customer side
- <span class="label label-added">ADDED</span> Free delivery time slot option
- <span class="label label-added">ADDED</span> Seller forgot password flow in app
- <span class="label label-added">ADDED</span> Delivery boy forgot password flow in app
- <span class="label label-fixed">FIXED</span> Product detail page improvement in website
- <span class="label label-fixed">FIXED</span> Order and self-pickup list pagination in admin panel
- <span class="label label-improved">IMPROVED</span> Product bulk upload system and process
- <span class="label label-updated">UPDATED</span> Updated App codes to the latest Flutter version (3.35.5)

## Version 2.1.2 - 13 Oct 2025

- <span class="label label-added">ADDED</span> Self pickup order functionality
- <span class="label label-updated">UPDATED</span> Updated App codes to the latest Flutter version (3.35.5)
- <span class="label label-fixed">FIXED</span> Deep link issue fixed
- <span class="label label-improved">IMPROVED</span> Return flow improvements
- <span class="label label-improved">IMPROVED</span> Low stock and return and other missing notification add
- <span class="label label-improved">IMPROVED</span> Minor issue fixes and performance improvements

## Version 2.1.1 - 13 Aug 2025

- <span class="label label-added">ADDED</span> Product AI description in product page (Partner app (delivery boy), admin panel)
- <span class="label label-added">ADDED</span> POS - Seller panel
- <span class="label label-added">ADDED</span> Refer and earn settings (Website, customer app, admin panel)
- <span class="label label-added">ADDED</span> Dynamic charges fields in system settings (Website, customer app, admin panel)
- <span class="label label-added">ADDED</span> Zoom image feature in product detail page (Website)
- <span class="label label-added">ADDED</span> Register as seller or delivery boy button in footer
- <span class="label label-added">ADDED</span> Option to enter product barcode while adding a product (Partner app (delivery boy))
- <span class="label label-updated">UPDATED</span> Updated App codes to the latest Flutter version (3.32.8)
- <span class="label label-fixed">FIXED</span> Firebase error in iOS devices solved (Web)
- <span class="label label-improved">IMPROVED</span> Minor issues have been fixed

## Version 2.1.0 - 25 June 2025

- <span class="label label-added">ADDED</span> SEO (Search engine optimization)
- <span class="label label-added">UPDATED</span>Updated App codes to the latest Flutter version (3.32.1)
- <span class="label label-added">IMPROVED</span> UI improvements
- <span class="label label-added">IMPROVED</span> Payment issue fixed
- <span class="label label-added">IMPROVED</span> Product screen issue fixed
- <span class="label label-added">IMPROVED</span> Notification issue fixed
- <span class="label label-added">IMPROVED</span> Delivery boy cash collection issue fixed
- <span class="label label-added">IMPROVED</span> Minor issues have been fixed

## Version 2.0.9 - 5 May 2025

- <span class="label label-updated">UPDATED</span> Updated App codes to the latest Flutter version (3.29.3)
- <span class="label label-improved">IMPROVED</span> UI improvements
- <span class="label label-improved">IMPROVED</span> Offline cart issue
- <span class="label label-improved">IMPROVED</span> Add seller, delivery boy and product issue fixed
- <span class="label label-improved">IMPROVED</span> Notification screen issue
- <span class="label label-improved">IMPROVED</span> Wallet screen issue
- <span class="label label-improved">IMPROVED</span> Minor issues have been fixed
- <span class="label label-improved">IMPROVED</span> Export module not found issue solved

## Version 2.0.8 - 3 April 2025

- <span class="label label-added">ADDED</span> Website convert ReactJS to NextJS
- <span class="label label-added">ADDED</span> Mobile password login option (Website, customer app, admin panel)
- <span class="label label-added">ADDED</span> Cash collection and fund transfer (Partner app (delivery boy))
- <span class="label label-improved">IMPROVED</span> Deeplink code improve (Customer app)
- <span class="label label-improved">IMPROVED</span> Improve slug functionality
- <span class="label label-compatible">COMPATIBLE</span> Flutter 3.27.4 - Seamlessly utilize the latest Flutter features (Customer app, partner app)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 2.0.7 - 13 Feb 2025

- <span class="label label-added">ADDED</span> Reorder option (Website, customer app)
- <span class="label label-improved">IMPROVED</span> Improve slug functionality
- <span class="label label-compatible">COMPATIBLE</span> Flutter 3.27.3 - Seamlessly utilize the latest Flutter features (Customer app, partner app)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 2.0.6 - 27 Dec 2024

- <span class="label label-added">ADDED</span> Email password login option (Admin panel, website, customer app, partner app)
- <span class="label label-added">ADDED</span> While delivery order otp option added (Admin panel, website, customer app, partner app)
- <span class="label label-added">ADDED</span> Search product by barcode (Admin panel, customer app)
- <span class="label label-added">ADDED</span> Seller active/inactive option for stop the accept new orders (Partner app)
- <span class="label label-compatible">COMPATIBLE</span> Laravel 10 - Seamlessly utilize the Laravel features (Admin panel, seller panel, delivery boy panel)
- <span class="label label-compatible">COMPATIBLE</span> Flutter 3.24.5 - Seamlessly utilize the latest Flutter features (Customer app, partner app)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 2.0.5 - 18 Oct 2024

- <span class="label label-added">ADDED</span> Live tracking option (Website, customer app, partner app)
- <span class="label label-added">ADDED</span> Stock management option into product listing (Admin panel, Seller panel)
- <span class="label label-added">ADDED</span> Paytabs payment option (Website, customer app, admin panel)
- <span class="label label-added">ADDED</span> Feature sections with dynamic position options (Admin panel, website, customer app)
- <span class="label label-added">ADDED</span> Product duplication option (Admin panel, partner app)
- <span class="label label-compatible">COMPATIBLE</span> Flutter 3.24.2 - Seamlessly utilize the latest Flutter features (Customer app, partner app)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 2.0.4 - 17 Sept 2024

- <span class="label label-added">ADDED</span> Twilio SMS gateway option for the OTP login and for status update messages to customer (Admin panel, website, customer app)
- <span class="label label-added">ADDED</span> Admin panel login page background image set dynamically from the admin panel settings (Admin panel)
- <span class="label label-added">ADDED</span> Search option added in many listing such as order, products, wallet history, transactions etc. (Partner app - Only in seller)
- <span class="label label-added">ADDED</span> Used latest trendy overlay cart access ui instead of older style access cart from the app bar (Customer app)
- <span class="label label-redesign">REDESIGN</span> Major UI improvement (Website)
- <span class="label label-compatible">COMPATIBLE</span> Flutter 3.24.2 - Seamlessly utilize the latest Flutter features (Customer app, partner app)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 2.0.3 - 22 Aug 2024

- <span class="label label-added">ADDED</span> Order popup while new order received (Admin panel, seller panel)
- <span class="label label-added">ADDED</span> Cashfree payment option (Checkout, wallet recharge)
- <span class="label label-added">ADDED</span> Polymap for map system in admin panel for cities (Zone) section (Admin panel)
- <span class="label label-added">ADDED</span> Admin can assign multiple cities to the seller for the delivery of the product (Admin panel)
- <span class="label label-added">ADDED</span> Customer will receive mail while returning/cancel the order (Customer app, website)
- <span class="label label-added">ADDED</span> Cart reminder notification for already added cart item to place order (Admin panel)
- <span class="label label-improved">IMPROVED</span> Major change - Commission flow and module improved (Admin panel)
- <span class="label label-redesign">REDESIGN</span> Major change - Login, checkout, intro slider screen redesigned (Customer app)
- <span class="label label-compatible">COMPATIBLE</span> Flutter 3.24.0 - Seamlessly utilize the latest Flutter features (Customer app, partner app)

## Version 2.0.2 - 23 July 2024

- <span class="label label-added">ADDED</span> Google and Apple login
- <span class="label label-added">ADDED</span> Guest cart management
- <span class="label label-added">ADDED</span> Category-wise filter in product listing (App)
- <span class="label label-added">ADDED</span> Category re-order option (Admin panel)
- <span class="label label-added">ADDED</span> Date filter option (Partner app)
- <span class="label label-added">ADDED</span> Maintenance mode option [Website]
- <span class="label label-added">ADDED</span> Dark theme mode (Website)
- <span class="label label-added">ADDED</span> Delivery note (Admin panel, app, website)
- <span class="label label-added">ADDED</span> Custom sound for receiving order (Partner app)
- <span class="label label-improved">IMPROVED</span> Cart list screen (Customer app)
- <span class="label label-improved">IMPROVED</span> Time slot module
- <span class="label label-improved">IMPROVED</span> Login module (Customer app, website)
- <span class="label label-fixed">FIXED</span> Other major ui improvements

## Version 2.0.1 - 07 June 2024

- <span class="label label-added">ADDED</span> PhonePe Payment Gateway for checkout & wallet recharge (Admin panel, website, customer app)
- <span class="label label-added">ADDED</span> Withdrawal request receipt upload/check option (Partner app, seller panel, delivery boy panel)
- <span class="label label-added">ADDED</span> Filters option in withdraw requests (Admin panel)
- <span class="label label-added">ADDED</span> Bulk product update (Admin panel)
- <span class="label label-added">ADDED</span> Export product csv file option (Admin panel)
- <span class="label label-added">ADDED</span> Share android & ios app link in manage option (Admin panel, customer app)
- <span class="label label-added">ADDED</span> Slug in category for better website navigation (Admin panel, website)
- <span class="label label-improved">IMPROVED</span> Orders table pagination with search (Admin panel)
- <span class="label label-improved">IMPROVED</span> Major improvement category flow (Website)
- <span class="label label-improved">IMPROVED</span> Products table pagination with search (Admin panel)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 2.0.0 - 24 May 2024

- <span class="label label-added">ADDED</span> Midtrans Payment Gateway (Admin panel, website, customer app)
- <span class="label label-added">ADDED</span> Withdrawal request (Partner app, seller panel, delivery boy panel)
- <span class="label label-added">ADDED</span> Category filter in product list screen (Website)
- <span class="label label-improved">IMPROVED</span> Major improvement optimized api calling (Website)
- <span class="label label-improved">IMPROVED</span> Major improvement category flow (Website)
- <span class="label label-improved">IMPROVED</span> Profile picture option [Gallery, camera option] (Customer app)
- <span class="label label-improved">IMPROVED</span> Firebase notifications to utilize HTTP v1 APIs, migrating from Legacy API
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 1.9.9 - 10 Apr 2024

- <span class="label label-added">ADDED</span> Language manage option from admin panel language settings (Admin panel)
- <span class="label label-added">ADDED</span> Product request approval system while add product from seller side (Admin panel)
- <span class="label label-added">ADDED</span> Rating photos gallery view in product detail page (Customer app, website)
- <span class="label label-added">ADDED</span> Wallet recharge using Paypal,PayStack (Website)
- <span class="label label-added">ADDED</span> Return and cancel order item option (Website)
- <span class="label label-added">ADDED</span> New IOS privacy API use reasons [PrivacyInfo.xcprivacy] (iOS apps)
- <span class="label label-improved">IMPROVED</span> Improve Tab system in store setting (Admin panel)
- <span class="label label-improved">IMPROVED</span> Product detail screen ui (Customer app)
- <span class="label label-improved">IMPROVED</span> Menu screen ui (Customer app)
- <span class="label label-improved">IMPROVED</span> Default english language if in admin panel language file not exist (Customer app)
- <span class="label label-improved">IMPROVED</span> Products price listing now visible both original and discount price (Website)
- <span class="label label-improved">IMPROVED</span> FCM Notification (Customer app, website)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 1.9.8 - 12 Mar 2024

- <span class="label label-added">ADDED</span> One-click download for database backup (Admin panel)
- <span class="label label-added">ADDED</span> Product reviews & ratings (Admin panel, customer app, website)
- <span class="label label-added">ADDED</span> Seller section display (Website)
- <span class="label label-added">ADDED</span> Country section display (Customer app, website)
- <span class="label label-added">ADDED</span> Wallet recharge options [Razorpay, Paypal, Stripe, Paystack, Paytm] (Customer app)
- <span class="label label-added">ADDED</span> Wallet recharge options [Razorpay, Stripe] (Website)
- <span class="label label-added">ADDED</span> Seller and delivery boy account deletion option (Partner app)
- <span class="label label-added">ADDED</span> Display of images in order details (Partner app)
- <span class="label label-updated">UPDATED</span> Added the option to include a redirect link to category, product, or custom URL in offers (Customer app, website)
- <span class="label label-improved">IMPROVED</span> Dashboard view enhancements (Admin panel)
- <span class="label label-improved">IMPROVED</span> Offer images manage in proper position instead of bottom fix position (Website)
- <span class="label label-improved">IMPROVED</span> Dark theme added to the login page (Admin panel, seller panel, delivery boy panel)
- <span class="label label-improved">IMPROVED</span> Bulk delete products (Admin panel)
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 1.9.7 - 02 Feb 2024

- <span class="label label-added">ADDED</span> Option: Seller wise add item into cart option (Single seller only add to cart option) (Admin panel, website, app)
- <span class="label label-added">ADDED</span> Wallet transaction history (Website, customer app)
- <span class="label label-added">ADDED</span> Seller transaction history (Seller app)
- <span class="label label-added">ADDED</span> Seller commission (Admin panel, seller panel)
- <span class="label label-added">ADDED</span> Return order item system with wallet (Website)
- <span class="label label-added">ADDED</span> Cancel order item system with wallet (Website)
- <span class="label label-added">ADDED</span> Wallet system added (Website)
- <span class="label label-added">ADDED</span> Edit and delete product option in seller (App)
- <span class="label label-improved">IMPROVED</span> Website Flow
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 1.9.6 - 29 Dec 2023

- <span class="label label-added">ADDED</span> Return order item system with wallet
- <span class="label label-added">ADDED</span> Cancel order item system with wallet
- <span class="label label-added">ADDED</span> Seller side product add option
- <span class="label label-added">ADDED</span> Wallet system added
- <span class="label label-improved">IMPROVED</span> Website Flow
- <span class="label label-fixed">FIXED</span> Other improvements and fixes

## Version 1.9.5 - 1 Nov 2023

- <span class="label label-improved">IMPROVED</span> Input validations (Admin panel)
- <span class="label label-improved">IMPROVED</span> Promo code validations (Admin panel, website, app)
- <span class="label label-improved">IMPROVED</span> In order page address validations (Admin panel, website, app)
- <span class="label label-improved">IMPROVED</span> Library updated (Website)
- <span class="label label-improved">IMPROVED</span> Security enhancements (Website)
- <span class="label label-improved">IMPROVED</span> User interface enhancements (Website)
- <span class="label label-improved">IMPROVED</span> Page loading performance (Website)
- <span class="label label-improved">IMPROVED</span> Checkout page validations (App)
- <span class="label label-improved">IMPROVED</span> App theme (App)
- <span class="label label-improved">IMPROVED</span> App fully compatible with iOS 17
- <span class="label label-fixed">FIXED</span> Address various other improvements and fixes across the platform

## Version 1.9.4 - 20 Sep 2023

- <span class="label label-added">ADDED</span> Brand-wise sale feature on both the website and app
- <span class="label label-added">ADDED</span> Options to toggle Brand Wise Sale visibility and set the number of items displayed in the Admin panel
- <span class="label label-added">ADDED</span> Options to show/hide categories and specify the number of items to display in the Admin panel
- <span class="label label-improved">IMPROVED</span> Enhance the phone input option during the login process on the website
- <span class="label label-improved">IMPROVED</span> Automatically hide time slots that have passed today's time
- <span class="label label-fixed">FIXED</span> Address various other improvements and fixes across the platform

## Version 1.9.3 - 05 Sep 2023

- <span class="label label-added">ADDED</span> Order detail page (Website)
- <span class="label label-added">ADDED</span> FSSAI detail inclusion in product detail page (Website, App, Panel)
- <span class="label label-added">ADDED</span> Get direction of seller store and customer location (Seller/Delivery Boy App)
- <span class="label label-added">ADDED</span> Call to seller and customer (Seller/Delivery Boy App)
- <span class="label label-fixed">FIXED</span> Seller commission issue (Admin panel)
- <span class="label label-updated">UPDATED</span> Admin panel product detail page variant image preview issue
- <span class="label label-improved">IMPROVED</span> Slug routings (Website)
- <span class="label label-improved">IMPROVED</span> Installation steps (Admin Panel)
- <span class="label label-improved">IMPROVED</span> Auto update system (Admin Panel)
- <span class="label label-redesign">REDESIGN</span> Order tracker (Customer App)

## Version 1.9.2 - 09 Aug 2023

- <span class="label label-added">ADDED</span> Order filter option with active and previous order type (App & Website)
- <span class="label label-added">ADDED</span> Added FCM Notification Functionality (Website)
- <span class="label label-added">ADDED</span> Image placeholder (Website)
- <span class="label label-improved">IMPROVED</span> Manage products in Seller panel
- <span class="label label-improved">IMPROVED</span> Cash collection in Delivery boy section
- <span class="label label-improved">IMPROVED</span> Cart total & promocode issue when item cancel in order
- <span class="label label-improved">IMPROVED</span> User role (Admin, Seller, Delivery Boy) login
- <span class="label label-improved">IMPROVED</span> Featured section in admin panel
- <span class="label label-improved">IMPROVED</span> Optimised code and enhanced performance for faster operation (Website)
- <span class="label label-improved">IMPROVED</span> Show full-page dialog for internet/API issues instead of toast messages (App)
- <span class="label label-fixed">FIXED</span> Cart, Checkout, Order detail, Invoice detail calculation issue solved

## Version 1.9.1 - 15 July 2023

- <span class="label label-fixed">FIXED</span> Addressed various bugs and issues to improve stability and user experience
- <span class="label label-improved">IMPROVED</span> Optimized code and enhanced performance for faster operation
- <span class="label label-improved">IMPROVED</span> Made minor adjustments to the user interface for improved usability
- <span class="label label-improved">IMPROVED</span> Implemented various enhancements to enhance overall functionality

## Version 1.9.0 - 20 June 2023

- <span class="label label-added">ADDED</span> FTP deployment feature has been added to the website
- <span class="label label-added">ADDED</span> Resend OTP functionality has been incorporated into the website
- <span class="label label-added">ADDED</span> Multi-language functionality has been implemented on the website
- <span class="label label-added">ADDED</span> A language management option has been added to both the app and website, allowing for easy language customisation from the panel side
- <span class="label label-improved">IMPROVED</span> Various bug fixes have been applied, resulting in improved performance and stability
- <span class="label label-compatible">COMPATIBLE</span> Flutter v3.10.5 - Seamlessly utilize the latest Flutter features

## Version 1.8.0 - 1 June 2023

- <span class="label label-added">ADDED</span> Paypal payment gateway (Website)
- <span class="label label-added">ADDED</span> Theme color-related settings in admin panel (Website, Admin Panel)
- <span class="label label-updated">UPDATED</span> Signing and registration flow (App, Website)
- <span class="label label-updated">UPDATED</span> Promo code module (Website)
- <span class="label label-fixed">FIXED</span> Various Small Bugs and Improvements (App, Website, Panels)

## Version 1.7.0 - 29 Apr 2023

- <span class="label label-added">ADDED</span> Promo code module
- <span class="label label-added">ADDED</span> Website settings in admin panel
- <span class="label label-improved">IMPROVED</span> Delivery boy earning module
- <span class="label label-improved">IMPROVED</span> Website UI/UX
- <span class="label label-fixed">FIXED</span> Various bugs and made general improvements to the app

## Version 1.6.0 - 21 Mar 2023

- <span class="label label-added">ADDED</span> Release a website version
- <span class="label label-added">ADDED</span> The ability for iOS app updates (in-app update)
- <span class="label label-added">ADDED</span> PayPal payment method
- <span class="label label-added">ADDED</span> Search feature in the admin panel to search through the menu
- <span class="label label-fixed">FIXED</span> Various bugs and made general improvements to the app

## Version 1.5.0 - 11 Mar 2023

- <span class="label label-added">ADDED</span> Url option in FCM notification
- <span class="label label-added">ADDED</span> App update option
- <span class="label label-added">ADDED</span> Popup offer image (Show popup offer image at app home screen)
- <span class="label label-added">ADDED</span> FCM push notification (Set URL redirection option)
- <span class="label label-added">ADDED</span> Received FCM push notification without login (App)
- <span class="label label-improved">IMPROVED</span> Major validation (App and panel)
- <span class="label label-fixed">FIXED</span> Various bugs and made general improvements

## Version 1.4.0 - 30 Jan 2023

- <span class="label label-added">ADDED</span> Dark/Light Theme (panel)
- <span class="label label-added">ADDED</span> Get the current location in the seller edit form(panel)
- <span class="label label-added">ADDED</span> Paytm payment gateway(app & panel)
- <span class="label label-added">ADDED</span> Section custom sorting(app & panel)
- <span class="label label-updated">UPDATED</span> Invoice download option directly instead of showing print preview (app/panel)
- <span class="label label-fixed">FIXED</span> Improvements & bug fixes(app & panel)

## Version 1.3.0 - 9 Jan 2023

- <span class="label label-added">ADDED</span> Stripe payment gateway
- <span class="label label-added">ADDED</span> Dynamically firebase settings
- <span class="label label-improved">IMPROVED</span> Customer side get data by latitude and longitude without consider city name(app and panel)
- <span class="label label-improved">IMPROVED</span> Maintenance mode (customer app)
- <span class="label label-fixed">FIXED</span> Multilevel category selection option while add product(panel)

## Version 1.2.0 - 29 Dec 2022

- <span class="label label-added">ADDED</span> Seller & delivery boy registration system (app)
- <span class="label label-added">ADDED</span> Order fcm notification (panel)
- <span class="label label-added">ADDED</span> Order status notify system by smtp (panel)
- <span class="label label-added">ADDED</span> Default city selection option in system settings (panel)
- <span class="label label-added">ADDED</span> Default city set at initial if map location not selected (app)
- <span class="label label-improved">IMPROVED</span> Seller & delivery boy registration system (panel)
- <span class="label label-improved">IMPROVED</span> Order fcm notification (app)
- <span class="label label-improved">IMPROVED</span> Auto admin panel installation system (panel)
- <span class="label label-improved">IMPROVED</span> Other minor improvements (app and panel)

## Version 1.1.0 - 02 Dec 2022

- <span class="label label-added">ADDED</span> Seller App/delivery boy app
- <span class="label label-added">ADDED</span> Meta data on share product option from app
- <span class="label label-added">ADDED</span> Admin panel installer
- <span class="label label-added">ADDED</span> Separate seller and delivery boy panels
- <span class="label label-improved">IMPROVED</span> Improvements and issues fixed
