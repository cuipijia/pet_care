const features = [
  "专业认证美容师", "进口专业产品", "一对一贴心服务", "卫生安全环境",
];

export default function About() {
  return (
    <section id="about" style={{ background: "#f8f8f8" }}>
      <div className="container">
        <div className="resp-grid" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }}>
          <div style={{
            background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
            borderRadius: 20, height: 400, display: "flex",
            alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: "6rem",
          }}>
            🐕‍🦺
          </div>
          <div>
            <h2 style={{ fontSize: "2.5rem", color: "#333", marginBottom: "1.5rem" }}>
              关于萌宠洗护之家
            </h2>
            <p style={{ color: "#666", marginBottom: "1rem", lineHeight: 1.8 }}>
              我们是一家专业从事宠物美容护理的服务机构，拥有多年行业经验和专业的美容师团队。
              我们致力于为每一只宠物提供最贴心的护理服务，让它们在舒适愉悦的环境中享受美容护理。
            </p>
            <p style={{ color: "#666", marginBottom: "1rem", lineHeight: 1.8 }}>
              所有美容师均经过专业培训认证，熟悉各类犬猫的品种特性，能够根据宠物的个体差异提供个性化的护理方案。
            </p>
            <div className="resp-features" style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: "1.5rem",
              marginTop: "2rem",
            }}>
              {features.map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: ".5rem", color: "#555" }}>
                  <span style={{ color: "#667eea", fontWeight: "bold", fontSize: "1.2rem" }}>✓</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
