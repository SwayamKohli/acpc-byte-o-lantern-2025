import { FaInstagram, FaWhatsapp, FaLinkedin } from "react-icons/fa";

export default function EventFooter() {
  return (
    <footer
      style={{
        marginTop: "3rem",
        paddingTop: "2rem",
        paddingBottom: "1.5rem",
        borderTop: "2px solid rgba(255, 127, 0, 0.3)",
        textAlign: "center",
        fontSize: "0.9rem",
        color: "#aaa",
        background:
          "linear-gradient(180deg, transparent 0%, rgba(26, 10, 10, 0.3) 100%)",
        position: "relative",
      }}
    >
      {/* Decorative top border effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100px",
          height: "2px",
          background: "linear-gradient(90deg, transparent, #FF7F00, transparent)",
          boxShadow: "0 0 10px rgba(255, 127, 0, 0.6)",
        }}
      ></div>

      {/* Organization Info */}
      <p
        style={{
          lineHeight: "1.8",
          marginBottom: "1.5rem",
          fontSize: "0.95rem",
        }}
      >
        <img
          src="/acpclogo.png"
          alt="ACPC Logo"
          style={{
            width: "70px",
            height: "70px",
            objectFit: "contain",
            margin: "0 auto 0.75rem",
            display: "block",
            filter: "drop-shadow(0 0 6px rgba(255, 127, 0, 0.4))",
            transition: "transform 0.3s ease, filter 0.3s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = "scale(1.08)";
            (e.currentTarget as HTMLImageElement).style.filter =
              "drop-shadow(0 0 10px rgba(255, 127, 0, 0.6))";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
            (e.currentTarget as HTMLImageElement).style.filter =
              "drop-shadow(0 0 6px rgba(255, 127, 0, 0.4))";
          }}
        />
        Organised by{" "}
        <strong
          style={{
            color: "#FF7F00",
            textShadow: "0 0 8px rgba(255, 127, 0, 0.5)",
          }}
        >
          Amity Competitive Programming Club (ACPC)
        </strong>
        <br />
        <span style={{ color: "#999", fontSize: "0.85rem" }}>
          Department of Information Technology • ASET, Amity University Uttar
          Pradesh, Noida
        </span>
      </p>

      {/* Social Links */}
      <div
        style={{
          marginTop: "1.5rem",
          marginBottom: "1.5rem",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        {/* WhatsApp */}
        <a
          href="https://chat.whatsapp.com/Bl5ImRHTyPR945bWfizvEL?mode=wwc"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "#25D366",
            textDecoration: "none",
            padding: "0.5rem 1rem",
            borderRadius: "8px",
            border: "1px solid rgba(37, 211, 102, 0.3)",
            background: "rgba(37, 211, 102, 0.05)",
            transition: "all 0.3s ease",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.9rem",
            fontWeight: "500",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(37, 211, 102, 0.15)";
            e.currentTarget.style.borderColor = "rgba(37, 211, 102, 0.6)";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 4px 12px rgba(37, 211, 102, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(37, 211, 102, 0.05)";
            e.currentTarget.style.borderColor = "rgba(37, 211, 102, 0.3)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <FaWhatsapp size={18} />
          WhatsApp
        </a>

        {/* Instagram */}
        <a
          href="https://instagram.com/acpc_amity"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "#E1306C",
            textDecoration: "none",
            padding: "0.5rem 1rem",
            borderRadius: "8px",
            border: "1px solid rgba(225, 48, 108, 0.3)",
            background: "rgba(225, 48, 108, 0.05)",
            transition: "all 0.3s ease",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.9rem",
            fontWeight: "500",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(225, 48, 108, 0.15)";
            e.currentTarget.style.borderColor = "rgba(225, 48, 108, 0.6)";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 4px 12px rgba(225, 48, 108, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(225, 48, 108, 0.05)";
            e.currentTarget.style.borderColor = "rgba(225, 48, 108, 0.3)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <FaInstagram size={18} />
          Instagram
        </a>
      </div>

      {/* Decorative separator */}
      <div
        style={{
          width: "60px",
          height: "1px",
          background: "rgba(255, 127, 0, 0.3)",
          margin: "1.5rem auto",
          boxShadow: "0 0 5px rgba(255, 127, 0, 0.3)",
        }}
      ></div>

      {/* Creator Credit */}
      <div
        style={{
          marginTop: "1.5rem",
          padding: "1rem",
          background: "rgba(0, 0, 0, 0.3)",
          borderRadius: "8px",
          maxWidth: "400px",
          margin: "1.5rem auto 0",
          border: "1px solid rgba(255, 127, 0, 0.2)",
        }}
      >
        <p
          style={{
            fontSize: "0.85rem",
            color: "#999",
            marginBottom: "0.5rem",
            lineHeight: "1.6",
          }}
        >
          <span
            style={{
              fontSize: "1.2rem",
              display: "block",
              marginBottom: "0.3rem",
            }}
          >
            ❤️
          </span>
          Made with passion by
        </p>
        <p
          style={{
            fontSize: "1rem",
            fontWeight: "bold",
            color: "#FF7F00",
            marginBottom: "0.3rem",
            textShadow: "0 0 8px rgba(255, 127, 0, 0.4)",
          }}
        >
          Swayam Kohli
        </p>
        <p
          style={{
            fontSize: "0.8rem",
            color: "#888",
            marginBottom: "0.75rem",
          }}
        >
          President • ACPC
        </p>
        <a
          href="https://linkedin.com/in/swayam-kohli-939801292"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "#0A66C2",
            textDecoration: "none",
            fontSize: "0.85rem",
            padding: "0.4rem 0.8rem",
            borderRadius: "6px",
            border: "1px solid rgba(10, 102, 194, 0.3)",
            background: "rgba(10, 102, 194, 0.05)",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            transition: "all 0.3s ease",
            fontWeight: "500",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(10, 102, 194, 0.15)";
            e.currentTarget.style.borderColor = "rgba(10, 102, 194, 0.6)";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow =
              "0 4px 12px rgba(10, 102, 194, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(10, 102, 194, 0.05)";
            e.currentTarget.style.borderColor = "rgba(10, 102, 194, 0.3)";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <FaLinkedin size={16} />
          Connect on LinkedIn
        </a>
      </div>

      {/* Ghost decoration */}
      <p
        style={{
          marginTop: "1.5rem",
          fontSize: "1.5rem",
          opacity: "0.3",
          animation: "float 4s ease-in-out infinite",
        }}
      >
        👻
      </p>
    </footer>
  );
}