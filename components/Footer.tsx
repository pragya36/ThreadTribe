import React from "react";

const Footer = () => {
  return (
    <footer style={{ 
      padding: "8rem 2rem 4rem", 
      borderTop: "1px solid var(--border)", 
      textAlign: "center", 
      color: "rgba(255,255,255,0.4)", 
      fontSize: "0.75rem", 
      textTransform: "uppercase",
      letterSpacing: "0.2em",
      fontFamily: "var(--font-inter), sans-serif"
    }}>
      <div style={{ marginBottom: "2rem", display: "flex", justifyContent: "center", gap: "2rem" }}>
        <a href="/privacy" style={{ opacity: 0.5 }}>Privacy</a>
        <a href="/shipping" style={{ opacity: 0.5 }}>Shipping</a>
        <a href="/terms" style={{ opacity: 0.5 }}>Terms</a>
      </div>
      &copy; {new Date().getFullYear()} THREADTRIBE. LAYERED BY DESIGN.
    </footer>
  );
};

export default Footer;
