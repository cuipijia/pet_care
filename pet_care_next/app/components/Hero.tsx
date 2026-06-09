export default function Hero() {
  return (
    <section id="home" style={{
      background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      color: "#fff",
      padding: "8rem 2rem 4rem",
    }}>
      <div style={{ maxWidth: 800 }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem", fontWeight: 700 }}>
          专业宠物美容护理服务
        </h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "2rem", opacity: 0.9 }}>
          让您的爱宠焕发活力，享受星级洗护体验
        </p>
        <a
          href="#contact"
          className="hero-cta"
          style={{
            display: "inline-block", background: "#fff", color: "#667eea",
            padding: "1rem 2.5rem", borderRadius: 50, textDecoration: "none",
            fontWeight: 600, fontSize: "1.1rem",
            boxShadow: "0 4px 15px rgba(0,0,0,.2)",
            transition: "transform .3s,box-shadow .3s",
          }}
        >
          立即预约
        </a>
      </div>
    </section>
  );
}
