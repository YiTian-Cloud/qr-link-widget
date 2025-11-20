qr-link-widget

A lightweight, self-contained QR code widget for React and Next.js apps.
Perfect for landing pages, dashboards, signup flows, and anywhere you want users to quickly open your site on their phone.

✓ Zero configuration
✓ Reusable across projects
✓ Works in any React 18+ or Next.js 13+/16+ app
✓ Includes copy-link button, styling, and truncated URL preview
✓ Small footprint — built with react-qr-code

🚀 Installation

Install from npm:

npm install qr-link-widget


Or with yarn / pnpm:

yarn add qr-link-widget
# or
pnpm add qr-link-widget

🧩 Usage (React / Next.js)
"use client"; 
import { QrLinkWidget } from "qr-link-widget";

export default function Example() {
  return (
    <div style={{ padding: 24 }}>
      <QrLinkWidget
        url="https://your-website.com"
        title="Scan to open"
        description="Point your camera to open this site on mobile."
        size={160}
        showCopyButton={true}
      />
    </div>
  );
}

🎨 Props
Prop	Type	Default	Description
url	string	required	The URL to encode in the QR code
title	string	"Scan to open on your phone"	Title text above QR
description	string	"Point your camera at the QR..."	Description under title
size	number	160	Size of QR code in pixels
showCopyButton	boolean	true	Show or hide the "Copy link" button
className	string	""	Optional wrapper class for layout
📸 Screenshot (placeholder)

You can replace this with real screenshots:

/screenshots/widget-preview.png
/screenshots/qr-example.png


For now:

📁 File Structure
qr-link-widget/
  src/
    QrLinkWidget.tsx
    index.ts
  dist/
    index.js
    index.d.ts
  package.json
  README.md

⚙️ Build (for contributors)
npm install
npm run build


Outputs TypeScript → /dist bundle compatible with:

ES Modules (index.mjs)

CommonJS (index.js)

Types (index.d.ts)

🧪 Local Test Page (optional)

The package includes a simple Vite test page for quick visual testing.

Run:

npm run dev


Then open:

http://localhost:5173/

🛠 Tech Stack

React 18+

Next.js 13–16 compatible

TypeScript

react-qr-code

Built with tsup for small bundle size

📦 Publishing to npm

Update version:
qr-link-widget 0.1.1
npm version patch


Publish:

npm publish --access public

🤝 Contributing

PRs and feature requests are welcome!
If you want to add options like QR colors, rounded style, or dark mode, feel free to open an issue.

📄 License

MIT © Yi Tian (YiTian-Cloud)