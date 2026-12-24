# FillStock

**FillStock** is a zero-API, browser-native inventory and procurement workbench built for multi-hub operations (such as Chennai Hub, Bengaluru Hub, and Mumbai Hub). It pairs a split-card authentication shell with a live stock dashboard, client-side **Photo-to-Order** memo OCR, spreadsheet batch intake, role-scoped activity tracking, and `localStorage` persistence with zero dummy data.

## Key Features
- **Authentication & Role-Based Access:** Split-card Sign In / Sign Up flow supporting **System Admin**, **Supply Manager**, and **Operations Staff** workspaces, capturing a per-session `loginTimestamp` for role-gated views.
- **Photo-to-Order (Client-Side OCR):** Uses `Tesseract.js` with offscreen canvas preprocessing (grayscale and contrast boost) plus deterministic `SKU-XXXX` bullet-block parsing—extracting SKU ID, Item Name, Target Hub, Quantity/Unit, Unit Price, Supplier, Min Reorder Threshold, and computed Line Totals while filtering out titles, stamps, and footers.
- **Reconciled Review & Ordering:** Side-by-side memo preview with header metadata, inline table editing, live subtotal/estimate variance recalculation, validation-gated **Add All to Ordering**, and `.xlsx` export.
- **Inventory Dashboard:** KPI summary cards (Total SKUs, Low Stock, Out of Stock, Pending Restock Value), Chart.js stock health and movement charts, category/warehouse/status filters, SKU creation/deletion, and CSV export.
- **Spreadsheet & Batch Intake:** Multi-format upload (`.xlsx`, `.xls`, `.csv`, `.txt`, `.json`), template downloads, inline batch review, and purchase order creation.
- **Session-Scoped Live Activity & Audit Logs:** **System Admin** views global activity across all users and sessions; **Supply Manager** and **Operations Staff** see only their own actions taken after their current login, alongside centralized admin tables for audit logs, users, POs, and uploaded documents.
- **Zero-Dummy Local Persistence:** Client-side state and history stored in `localStorage` via `BtpStore` without hardcoded mock rows or external OCR billing dependencies.

## Tech Stack
- HTML5, CSS3 (Slate & Sky-Cobalt tokens), Vanilla JavaScript
- Tesseract.js (browser-local OCR)
- Chart.js (analytics visualizations)
- SheetJS / `xlsx` (spreadsheet parsing, templates, and `.xlsx` export)

## Project Structure
- `index.html` — Split-card auth view, sidebar/shell layout, dashboard, Photo-to-Order & batch intake views, admin view, and modals.
- `styles.css` — Theme tokens, layout, role banners, tables, modals, and auth/workspace styling.
- `app.js` — UI state, bullet-block parser, inline editing, filtering, charts, batch review, RBAC activity filtering, and PO creation logic.
- `btp-store.js` — `localStorage`-backed store for users, sessions, inventory, POs, documents, and audit logs.
