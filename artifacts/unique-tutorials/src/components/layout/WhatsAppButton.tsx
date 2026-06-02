import { useState, useEffect } from "react";

const PHONE = "918368209926";
const MESSAGE = encodeURIComponent(
  "Hi! I'm interested in enrolling at Unique Tutorials. Could you share details about classes and timings?"
);
const WA_URL = `https://wa.me/${PHONE}?text=${MESSAGE}`;

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(true);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    const pulseTimer = setTimeout(() => setPulse(false), 6000);
    return () => {
      clearTimeout(timer);
      clearTimeout(pulseTimer);
    };
  }, []);

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
      }}
    >
      {tooltip && (
        <div
          className="rounded-xl px-4 py-2 text-sm font-medium shadow-lg"
          style={{
            background: "#fff",
            color: "#0A1628",
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            animation: "fadeInUp 0.2s ease",
            whiteSpace: "nowrap",
          }}
          data-testid="whatsapp-tooltip"
        >
          Chat with us on WhatsApp
          <div
            style={{
              position: "absolute",
              bottom: "-6px",
              right: "22px",
              width: 0,
              height: 0,
              borderLeft: "6px solid transparent",
              borderRight: "6px solid transparent",
              borderTop: "6px solid #fff",
            }}
          />
        </div>
      )}

      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="button-whatsapp"
        onMouseEnter={() => setTooltip(true)}
        onMouseLeave={() => setTooltip(false)}
        aria-label="Chat with Unique Tutorials on WhatsApp"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
          boxShadow: "0 4px 24px rgba(37,211,102,0.45)",
          cursor: "pointer",
          textDecoration: "none",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          position: "relative",
        }}
        onMouseDown={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.transform = "scale(0.93)";
        }}
        onMouseUp={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.08)";
        }}
      >
        {pulse && (
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: "rgba(37,211,102,0.4)",
              animation: "waPulse 1.6s ease-out infinite",
            }}
          />
        )}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="30"
          height="30"
          fill="white"
          aria-hidden="true"
        >
          <path d="M16 3C9.373 3 4 8.373 4 15c0 2.385.68 4.61 1.857 6.504L4 29l7.697-1.826A11.94 11.94 0 0 0 16 28c6.627 0 12-5.373 12-12S22.627 3 16 3zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10a9.94 9.94 0 0 1-5.145-1.428l-.36-.222-4.573 1.084 1.113-4.464-.237-.376A9.944 9.944 0 0 1 6 15c0-5.523 4.477-10 10-10zm-3.172 5.5c-.22 0-.576.082-.878.41-.303.327-1.156 1.13-1.156 2.754 0 1.625 1.182 3.196 1.347 3.418.165.22 2.312 3.73 5.71 5.084 2.836 1.118 3.407.896 4.022.84.614-.057 1.98-.81 2.26-1.594.28-.782.28-1.453.196-1.594-.083-.14-.303-.22-.634-.386-.33-.165-1.98-.977-2.286-1.09-.305-.11-.527-.165-.75.165-.22.33-.856 1.09-1.05 1.31-.193.22-.385.248-.716.083-.33-.165-1.392-.513-2.651-1.636-.98-.873-1.64-1.95-1.834-2.28-.193-.33-.02-.51.145-.673.149-.148.33-.385.496-.578.165-.193.22-.33.33-.55.11-.22.056-.413-.027-.578-.084-.165-.738-1.8-1.02-2.465-.265-.64-.54-.553-.737-.563l-.628-.01z" />
        </svg>
      </a>

      <style>{`
        @keyframes waPulse {
          0% { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
