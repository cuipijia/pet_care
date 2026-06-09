const services = [
  { icon: "🛁", title: "基础洗护", desc: "专业洗澡、吹毛、剪指甲、耳道清洁、肛门腺清理", price: "¥80起" },
  { icon: "✂️", title: "美容造型", desc: "全身修剪、造型设计、染色、美容SPA护理", price: "¥150起" },
  { icon: "💆", title: "深度护理", desc: "药浴治疗、皮肤护理、去油除螨、毛发护理", price: "¥200起" },
  { icon: "🚿", title: "SPA水疗", desc: "水疗按摩、精油护理、减压放松、芳香疗法", price: "¥280起" },
];

export default function Services() {
  return (
    <section id="services" style={{ background: "#fff" }}>
      <div className="container">
        <div className="section-title">
          <h2>我们的服务</h2>
          <p>为您的宠物提供全方位的专业护理服务</p>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "2rem",
        }}>
          {services.map((s) => (
            <div key={s.title} style={{
              background: "#f9f9f9",
              borderRadius: 15,
              padding: "2rem",
              textAlign: "center",
              border: "2px solid transparent",
              transition: "transform .3s,box-shadow .3s,border-color .3s",
            }}>
              <div style={{
                width: 80, height: 80,
                background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
                borderRadius: "50%", display: "flex", alignItems: "center",
                justifyContent: "center", margin: "0 auto 1.5rem", fontSize: "2rem", color: "#fff",
              }}>
                {s.icon}
              </div>
              <h3 style={{ color: "#333", marginBottom: "1rem", fontSize: "1.3rem" }}>{s.title}</h3>
              <p style={{ color: "#666", fontSize: ".95rem" }}>{s.desc}</p>
              <span style={{
                display: "inline-block", background: "#667eea", color: "#fff",
                padding: ".5rem 1.5rem", borderRadius: 20, fontWeight: 600, marginTop: "1rem", fontSize: ".9rem",
              }}>
                {s.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
