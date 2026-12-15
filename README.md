# TOWN-X Website

A responsive storefront prototype and browser-based demo admin dashboard for TOWN-X.

## Preview locally
1. Download and extract the ZIP.
2. Open `index.html` in a browser, or use VS Code Live Server.
3. Open `admin.html` to manage demo products.
4. Demo password: `townx2027` (change it in `admin.js` before testing).

## Before publishing
1. Open `app.js`.
2. Replace `whatsappNumber` with your WhatsApp number in international format using digits only, e.g. `919876543210`.
3. Replace `instagramUrl` with your real Instagram profile URL.
4. Change the demo password in `admin.js` if you want to test the prototype.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload **all files** from this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Open the published Pages URL.

## Important limitations
This is a working front-end prototype. Products and uploaded images are stored in the browser's `localStorage`, so changes made in the admin dashboard appear only in that same browser/device. They are not shared with customers or other devices and can be cleared by browser data cleanup. The demo admin password is visible in source code and is not secure. GitHub Pages is static hosting; before taking real orders or sharing admin access, connect Supabase (or another backend) for secure authentication, shared product storage, image storage, and order management. WhatsApp checkout is a pre-filled enquiry message; it does not process payments or verify Instagram follows automatically.
