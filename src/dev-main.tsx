import React from "react";
import ReactDOM from "react-dom/client";
import { QrLinkWidget } from "./QrLinkWidget";

const DEMO_URL =
  "https://i-host.vercel.app/";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f1f5f9",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
      }}
    >
      <div style={{ padding: 24 }}>
        <h1
          style={{
            fontSize: 20,
            fontWeight: 600,
            marginBottom: 12,
            color: "#0f172a",
          }}
        >
          QR Link Widget – Dev Test
        </h1>
        <p style={{ fontSize: 13, color: "#475569", marginBottom: 16 }}>
          This is a standalone test page inside the <code>qr-link-widget</code>{" "}
          package. The QR code below should point to:
          <br />
          <span style={{ fontFamily: "monospace" }}>{DEMO_URL}</span>
        </p>

        <QrLinkWidget
          url={DEMO_URL}
          title="Open iHost on your phone"
          description="Scan this QR with your phone camera to open the iHost homepage."
        />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
