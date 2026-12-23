# FillStock

**FillStock** is a browser-based inventory and procurement workbench designed for multi-warehouse operations (such as Chennai Hub, Bengaluru DC, and Mumbai Depot). It combines a live stock dashboard, requisition intake and review workflows, an admin audit workspace, and client-side persistence.

## Key Features
* **Authentication & Role Access:** Sign In / Sign Up flows supporting **System Admin**, **Supply Manager**, and **Operations Staff** views with role-gated workspaces.
* **Inventory Dashboard:** KPI summary cards (Total SKUs, Low Stock, Out of Stock, Pending Restock Value), Chart.js stock health and movement charts, category/warehouse/status filtering, SKU creation/deletion, CSV export, and a live activity feed.
* **Requisition & Batch Intake:** Spreadsheet/document upload (`.xlsx`, `.xls`, `.csv`, `.txt`, `.json`), template downloads, inline batch review/editing, and purchase order creation.
* **Admin & Audit Logs:** Centralized tables for audit logs, registered users, purchase orders, and uploaded documents.
* **Local Persistence:** Client-side state and history stored in `localStorage` via `BtpStore`.

## Tech Stack
* HTML5, CSS3, Vanilla JavaScript
* Chart.js (analytics visualizations)
* SheetJS / `xlsx` (spreadsheet parsing and template generation)

## Project Structure
* `index.html` — Auth view, sidebar/shell layout, dashboard, documents/intake view, admin view, and modals.
* `styles.css` — Layout, role banners, tables, modals, and auth/workspace styling.
* `app.js` — UI state, filtering, charts, batch review, and PO creation logic.
* `btp-store.js` — `localStorage`-backed store for users, sessions, inventory, POs, documents, and audit logs.
