"use client";

import React from "react";
import QRCode from "react-qr-code";

export interface QrLinkWidgetProps {
  url: string;                 // URL to encode in QR
  title?: string;
  description?: string;
  size?: number;               // QR size in pixels
  showCopyButton?: boolean;
  className?: string;          // for host layout
}

const truncateUrl = (url: string, max = 40) => {
  if (url.length <= max) return url;
  return url.slice(0, max - 3) + "...";
};

export const QrLinkWidget: React.FC<QrLinkWidgetProps> = ({
  url,
  title = "Scan to open on your phone",
  description = "Point your camera at the QR code or copy the link below.",
  size = 160,
  showCopyButton = true,
  className = "",
}) => {
  const urlForDisplay = truncateUrl(url);

  const handleCopy = async () => {
    if (!(navigator && "clipboard" in navigator)) {
      alert("Clipboard not available in this browser.");
      return;
    }

    try {
      await navigator.clipboard.writeText(url);
      alert("Link copied to clipboard");
    } catch (err) {
      console.error(err);
      alert("Unable to copy link");
    }
  };

  const styles: { [key: string]: React.CSSProperties } = {
    outer: {
      borderRadius: 16,
      border: "1px solid #e5e7eb",
      padding: 16,
      maxWidth: 280,
      background: "rgba(255,255,255,0.95)",
      boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
    },
    title: {
      fontSize: 16,
      fontWeight: 600,
      color: "#111827",
    },
    description: {
      fontSize: 13,
      color: "#6b7280",
      lineHeight: 1.4,
    },
    qrWrapper: {
      alignSelf: "center",
      padding: 12,
      borderRadius: 18,
      border: "1px solid #e5e7eb",
      background: "#f9fafb",
    },
    url: {
      fontSize: 11,
      color: "#6b7280",
      wordBreak: "break-all",
    },
    urlLabel: {
      fontWeight: 500,
    },
    buttonRow: {
      display: "flex",
      gap: 8,
      marginTop: 4,
    },
    button: {
      flex: 1,
      fontSize: 13,
      padding: "6px 10px",
      borderRadius: 9999,
      border: "1px solid #d1d5db",
      background: "#ffffff",
      color: "#374151",
      cursor: "pointer",
      outline: "none",
      whiteSpace: "nowrap",
    },
  };

  return (
    <div className={className} style={styles.outer}>
      {title && <div style={styles.title}>{title}</div>}
      {description && <p style={styles.description}>{description}</p>}

      <div style={styles.qrWrapper}>
        <QRCode value={url} size={size} />
      </div>

      <div style={styles.url}>
        <span style={styles.urlLabel}>URL: </span>
        {urlForDisplay}
      </div>

      {showCopyButton && (
        <div style={styles.buttonRow}>
          <button type="button" style={styles.button} onClick={handleCopy}>
            Copy link
          </button>
        </div>
      )}
    </div>
  );
};

export default QrLinkWidget;
