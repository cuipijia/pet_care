"use client";
import { useState, useEffect } from "react";

const navItems = [
  { href: "#home", label: "首页" },
  { href: "#services", label: "服务项目" },
  { href: "#about", label: "关于我们" },
  { href: "#environment", label: "店内环境" },
  { href: "#gallery", label: "作品展示" },
  { href: "#contact", label: "联系我们" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <nav style={{
      background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
      padding: "1rem 2rem",
      position: "fixed",
      width: "100%",
      top: 0,
      zIndex: 1000,
      boxShadow: "0 2px 10px rgba(0,0,0,.1)",
    }}>
      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <div style={{ color: "#fff", fontSize: "1.5rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            width: 40, height: 40, background: "#fff", borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem",
          }}>🐾</span>
          萌宠洗护之家
        </div>

        {isMobile && (
          <button onClick={() => setOpen(!open)} style={{
            color: "#fff", fontSize: "1.5rem", cursor: "pointer",
            background: "none", border: "none",
          }}>
            ☰
          </button>
        )}

        <ul style={{
          display: isMobile ? (open ? "flex" : "none") : "flex",
          listStyle: "none",
          gap: isMobile ? "0" : "2rem",
          flexDirection: isMobile ? "column" : "row",
          position: isMobile ? "absolute" as const : "static" as const,
          top: isMobile ? 70 : "auto",
          left: isMobile ? 0 : "auto",
          right: isMobile ? 0 : "auto",
          background: isMobile ? "linear-gradient(135deg,#667eea 0%,#764ba2 100%)" : "none",
          padding: isMobile ? "1rem 2rem" : "0",
        }}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                style={{ color: "#fff", textDecoration: "none", fontWeight: 500, display: "block", padding: isMobile ? ".6rem 0" : "0" }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
