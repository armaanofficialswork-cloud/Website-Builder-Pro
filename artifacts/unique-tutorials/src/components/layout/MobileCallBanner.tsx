import { useState, useEffect } from "react";
import { Phone } from "lucide-react";

const PHONE = "08368209926";
const PHONE_DISPLAY = "083682 09926";

export function MobileCallBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 120);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40"
      style={{
        transform: visible ? "translateY(0)" : "translateY(100%)",
        transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
      }}
      data-testid="mobile-call-banner"
    >
      <div
        style={{
          background: "linear-gradient(90deg, #0A1628 0%, #1a2744 100%)",
          borderTop: "1px solid rgba(245,166,35,0.3)",
          boxShadow: "0 -4px 24px rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
          <span
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: "11px",
              fontFamily: "Inter, sans-serif",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Admissions Open — Classes IX–XII
          </span>
          <span
            style={{
              color: "#fff",
              fontSize: "14px",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {PHONE_DISPLAY}
          </span>
        </div>

        <a
          href={`tel:${PHONE}`}
          data-testid="button-mobile-call"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "linear-gradient(135deg, #F5A623 0%, #e08e0b 100%)",
            color: "#0A1628",
            fontFamily: "Poppins, sans-serif",
            fontWeight: 700,
            fontSize: "14px",
            padding: "10px 20px",
            borderRadius: "8px",
            textDecoration: "none",
            whiteSpace: "nowrap",
            flexShrink: 0,
            boxShadow: "0 2px 12px rgba(245,166,35,0.45)",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          <Phone size={16} strokeWidth={2.5} />
          Call Now
        </a>
      </div>
    </div>
  );
}
