export default function Footer() {
  return (
    <footer style={{
      background: "#2c2c2c", color: "#fff", padding: "2rem", textAlign: "center",
    }}>
      <p style={{ opacity: 0.7, fontSize: ".9rem" }}>
        &copy; 2024 萌宠洗护之家. All rights reserved.
      </p>
      <div style={{
        display: "flex", justifyContent: "center", gap: "1.5rem", marginTop: "1rem",
      }}>
        <a href="#" title="微信" style={{ color: "#fff", fontSize: "1.5rem", opacity: 0.7, textDecoration: "none" }}>💬</a>
        <a href="#" title="微博" style={{ color: "#fff", fontSize: "1.5rem", opacity: 0.7, textDecoration: "none" }}>📱</a>
        <a href="#" title="小红书" style={{ color: "#fff", fontSize: "1.5rem", opacity: 0.7, textDecoration: "none" }}>📷</a>
      </div>
    </footer>
  );
}
