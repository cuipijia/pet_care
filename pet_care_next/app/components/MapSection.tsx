"use client";
import { useEffect, useRef } from "react";

const AMAP_KEY = "ace0bb7f06399303cb76a3a749fbd162";
const CENTER: [number, number] = [121.4485, 31.2650];

export default function MapSection() {
  const mapRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const script = document.createElement("script");
    script.src = `https://webapi.amap.com/maps?v=2.0&key=${AMAP_KEY}`;
    script.async = true;

    script.onload = () => {
      const c = mapRef.current;
      if (!c || typeof AMap === "undefined") return;
      try {
        const map = new AMap.Map(c, {
          zoom: 16,
          center: CENTER,
          mapStyle: "amap://styles/fresh",
          showIndoorMap: false,
          features: ["bg", "road", "point"],
        });
        const marker = new AMap.Marker({
          position: CENTER,
          icon: new AMap.Icon({
            size: new AMap.Size(36, 48),
            image: "https://webapi.amap.com/theme/v1.3/markers/n/mark_r.png",
            imageSize: new AMap.Size(36, 48),
            imageOffset: new AMap.Pixel(-18, -48),
          }),
          anchor: "bottom-center" as const,
          offset: new AMap.Pixel(0, -5),
        });
        marker.setMap(map);
        const info = new AMap.InfoWindow({
          content: `<div style="padding:8px 6px;line-height:1.6;min-width:160px">
            <div style="font-weight:700;font-size:14px;color:#333">🐾 萌宠洗护之家</div>
            <div style="color:#888;font-size:12px;margin-top:2px">上海市宜川路街道陕西北路1620号</div>
          </div>`,
          offset: new AMap.Pixel(0, -32),
          closeWhenClickMap: true,
        });
        info.open(map, marker.getPosition());
        marker.on("click", () => info.open(map, marker.getPosition()));
      } catch {
        if (c) c.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#999;font-size:13px;background:#f5f5f5;border-radius:16px">🗺️ 陕西北路1620号</div>`;
      }
    };

    document.head.appendChild(script);
  }, []);

  return (
    <section id="map" style={{ background: "#fff", padding: "4rem 2rem" }}>
      <div className="container">
        <div className="resp-grid" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "center",
        }}>
          <div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>
              📍 萌宠洗护之家
            </h3>
            <p style={{ color: "#666", fontSize: ".95rem", marginBottom: ".8rem" }}>
              上海市宜川路街道陕西北路1620号
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: ".5rem", marginBottom: ".5rem" }}>
              <span>🚇</span><span style={{ color: "#555" }}>7号线岚皋路站 步行10分钟</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: ".5rem", marginBottom: "1rem" }}>
              <span>🅿️</span><span style={{ color: "#555" }}>门前免费停车位</span>
            </div>
            <div style={{
              marginTop: "1rem", fontSize: ".85rem", color: "#888",
              lineHeight: 1.6, background: "#f9f9ff",
              padding: ".8rem 1rem", borderRadius: 10,
            }}>
              💡 位于陕西北路与宜川路交叉口附近，临街店铺，门头清晰可见
            </div>
          </div>
          <div>
            <div
              ref={mapRef}
              style={{ width: "100%", height: 280, borderRadius: 16, overflow: "hidden", background: "#f0f0f0" }}
            >
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", height: "100%", color: "#999",
                fontSize: 13, textAlign: "center", padding: "1rem",
              }}>
                <div style={{ fontSize: "2rem", marginBottom: ".3rem" }}>🗺</div>
                <div style={{ fontWeight: 500, color: "#666" }}>陕西北路1620号</div>
                <div style={{ color: "#bbb", fontSize: 11, marginTop: 4 }}>上海市宜川路街道</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
