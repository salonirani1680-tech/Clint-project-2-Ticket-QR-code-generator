# Ticket QR Code Generator Worker

A lightweight, browser-based event ticketing system built with vanilla HTML, CSS, and JavaScript. 

## Features
- **Ticket Generation:** Create unique passes (VIP, General, Speaker, Staff) with secure encoded JSON payloads.
- **QR Code Integration:** Powered by `qrcode.js` for instant, scannable QR badge generation.
- **Persistent Storage:** Automatically saves ticket logs to the browser's `localStorage`.
- **Worker Utilities:** Print physical badges, download individual QR code images (`.png`), export full attendee records to CSV, and manage records via an interactive log table.

## Quick Start
1. Clone or download the repository files (`index.html`, `styles.css`, `app.js`).
2. Open `index.html` directly in any modern web browser. No backend or build step required!