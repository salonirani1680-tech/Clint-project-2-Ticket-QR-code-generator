# Project Prompt: Ticket QR Code Generator Worker

Build a client-side Ticket QR Code Generator and Worker management tool using clean, modular **HTML5**, **CSS3**, and **Vanilla JavaScript** split across three distinct files (`index.html`, `styles.css`, `app.js`). 

## Core Requirements
1. **UI Layout:** A responsive dashboard featuring a ticket generation form on the left, a printable ticket badge preview with QR code on the right, and a full-width persistent attendee log table below.
2. **Functionality:** 
   - Dynamically generate unique ticket IDs (`TCK-XXXXXX`).
   - Render scannable QR codes containing encoded attendee JSON data using CDN-based `qrcode.js`.
   - Persist attendee data using `localStorage`.
   - Provide worker utilities including printable badge styles (`@media print`), direct QR code `.png` image downloads, CSV data export, and single/bulk record deletion.
3. **Constraints:** Pure front-end code only—no backend servers, frameworks, or build tools.