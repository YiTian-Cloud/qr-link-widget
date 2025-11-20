"use client";

import { QrLinkWidget } from "@yitian-cloud/qr-link-widget";

const DEMO_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://i-host.vercel.app/";

export default function QrWidgetTestPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="max-w-md w-full p-6">
        <h1 className="text-xl font-semibold mb-4 text-slate-900">
          QR Widget Test
        </h1>
        <p className="text-sm text-slate-600 mb-4">
          This page only renders the <code>QrLinkWidget</code> component so we
          can confirm the library works independently of the rest of iHost.
        </p>

        <div className="flex justify-center">
          <QrLinkWidget
            url={DEMO_URL}
            title="Test: Open iHost on your phone"
            description="Scan this QR to open the iHost homepage on mobile."
          />
        </div>
      </div>
    </main>
  );
}
