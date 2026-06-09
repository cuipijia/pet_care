"use client";
import { useEffect, useRef, useState, useCallback } from "react";

const slides = [
  { img: "images/env-reception.jpg", title: "温馨接待大厅", desc: "明亮宽敞的接待区，配备舒适等候沙发、免费WiFi和宠物饮水机，柔和的灯光与木质装修营造温馨氛围。" },
  { img: "images/env-grooming.jpg", title: "专业美容工作室", desc: "进口专业美容设备、恒温洗浴系统、负离子吹风机，每个工位独立消毒，给宠物最安全的美容体验。" },
  { img: "images/env-care.jpg", title: "健康护理专区", desc: "配备药浴设备、SPA水疗池和全套专业护理工具，为有特殊需求的宠物提供专属的健康护理服务。" },
  { img: "images/env-boarding.jpg", title: "舒适寄养空间", desc: "独立宽敞的寄养笼舍，每日定时清洁消毒，柔软睡垫和玩具配备齐全，24小时监控让您安心出远门。" },
];

export default function EnvironmentCarousel() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number) => {
    const len = slides.length;
    setCurrent(((idx % len) + len) % len);
  }, []);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  const startAutoPlay = useCallback(() => {
    stopAutoPlay();
    timerRef.current = setInterval(next, 4000);
  }, [next]);

  const stopAutoPlay = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  }, []);

  useEffect(() => { startAutoPlay(); return stopAutoPlay; }, [startAutoPlay, stopAutoPlay]);

  return (
    <section id="environment" className="environment" style={{ background: "#f8f8f8", paddingBottom: "4rem" }}>
      <div className="container">
        <div className="section-title">
          <h2>店内环境</h2>
          <p>温馨舒适的环境，给您的爱宠家一般的体验</p>
        </div>
        <div
          style={{
            position: "relative", maxWidth: 1000, margin: "0 auto",
            overflow: "hidden", borderRadius: 20,
            boxShadow: "0 8px 30px rgba(0,0,0,.12)",
          }}
          onMouseEnter={stopAutoPlay}
          onMouseLeave={startAutoPlay}
        >
          <div style={{
            display: "flex",
            transition: "transform .5s ease-in-out",
            transform: `translateX(-${current * 100}%)`,
          }}>
            {slides.map((s, i) => (
              <div key={i} style={{ minWidth: "100%", position: "relative" }}>
                <div style={{
                  width: "100%", height: 500, background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: "4rem",
                }}>
                  {i === 0 ? "🏠" : i === 1 ? "✂️" : i === 2 ? "💊" : "🏡"}
                </div>
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "linear-gradient(transparent,rgba(0,0,0,.7))",
                  padding: "3rem 2rem 2rem", color: "#fff",
                }}>
                  <h3 style={{ fontSize: "1.6rem", marginBottom: ".3rem" }}>{s.title}</h3>
                  <p style={{ fontSize: ".95rem", opacity: 0.9, lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={prev}
            style={{
              position: "absolute", top: "50%", left: 16, transform: "translateY(-50%)",
              background: "rgba(255,255,255,.25)", color: "#fff", border: "none",
              width: 50, height: 50, borderRadius: "50%", fontSize: "1.5rem",
              cursor: "pointer", zIndex: 10, backdropFilter: "blur(4px)",
            }}
          >
            ❮
          </button>
          <button
            onClick={next}
            style={{
              position: "absolute", top: "50%", right: 16, transform: "translateY(-50%)",
              background: "rgba(255,255,255,.25)", color: "#fff", border: "none",
              width: 50, height: 50, borderRadius: "50%", fontSize: "1.5rem",
              cursor: "pointer", zIndex: 10, backdropFilter: "blur(4px)",
            }}
          >
            ❯
          </button>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: "1.5rem" }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              style={{
                width: 12, height: 12, borderRadius: "50%",
                border: "2px solid #667eea",
                background: i === current ? "#667eea" : "transparent",
                cursor: "pointer", padding: 0,
                transform: i === current ? "scale(1.2)" : "scale(1)",
                transition: "all .3s",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
