"use client";
import { useState } from "react";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    alert(`感谢 ${name} 的预约！我们会尽快与您联系确认。`);
    form.reset();
  };

  return (
    <section id="contact" style={{
      background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
      color: "#fff",
    }}>
      <div className="container">
        <div className="resp-grid-2" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
        }}>
          <div>
            <h2 style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>联系我们</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <ContactItem icon="📍" title="地址" text="上海市宜川路街道陕西北路1620号" />
              <ContactItem icon="🗺️" title="查看地图" text={<a href="#map" style={{ color: "#fff", textDecoration: "underline" }}>点击查看店铺位置地图</a>} />
              <ContactItem icon="📞" title="电话" text="021-5888-8888" />
              <ContactItem icon="⏰" title="营业时间" text="周一至周日 9:00-21:00" />
              <ContactItem icon="📧" title="邮箱" text="contact@petgrooming.com" />
            </div>
          </div>
          <div style={{
            background: "#fff", borderRadius: 20, padding: "2.5rem", color: "#333",
          }}>
            <h3 style={{ marginBottom: "1.5rem", fontSize: "1.3rem" }}>预约服务</h3>
            <form onSubmit={handleSubmit}>
              <FormField label="您的姓名" name="name" type="text" placeholder="请输入姓名" required />
              <FormField label="联系电话" name="phone" type="tel" placeholder="请输入手机号" required />
              <SelectField
                label="宠物类型" name="pet" required
                options={[
                  { value: "", label: "请选择" },
                  { value: "dog", label: "狗狗" },
                  { value: "cat", label: "猫咪" },
                  { value: "other", label: "其他" },
                ]}
              />
              <SelectField
                label="服务项目" name="service" required
                options={[
                  { value: "", label: "请选择" },
                  { value: "basic", label: "基础洗护" },
                  { value: "grooming", label: "美容造型" },
                  { value: "care", label: "深度护理" },
                  { value: "spa", label: "SPA水疗" },
                ]}
              />
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", marginBottom: ".5rem", fontWeight: 500, color: "#555" }}>
                  备注信息
                </label>
                <textarea
                  name="message"
                  placeholder="请告诉我们宠物的基本情况和特殊需求"
                  style={{
                    width: "100%", padding: ".8rem 1rem", border: "2px solid #e0e0e0",
                    borderRadius: 10, fontSize: "1rem", fontFamily: "inherit",
                    resize: "vertical", minHeight: 120,
                  }}
                />
              </div>
              <button type="submit" style={{
                width: "100%", padding: "1rem",
                background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
                color: "#fff", border: "none", borderRadius: 10,
                fontSize: "1.1rem", fontWeight: 600, cursor: "pointer",
              }}>
                提交预约
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, title, text }: { icon: string; title: string; text: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
      <div style={{
        width: 50, height: 50, background: "rgba(255,255,255,.2)",
        borderRadius: "50%", display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: "1.3rem", flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <h4 style={{ marginBottom: ".3rem", fontSize: "1.1rem" }}>{title}</h4>
        <p style={{ opacity: 0.9, fontSize: ".95rem" }}>{text}</p>
      </div>
    </div>
  );
}

function FormField({ label, name, type, placeholder, required }: {
  label: string; name: string; type: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <label htmlFor={name} style={{ display: "block", marginBottom: ".5rem", fontWeight: 500, color: "#555" }}>
        {label}
      </label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder}
        style={{
          width: "100%", padding: ".8rem 1rem", border: "2px solid #e0e0e0",
          borderRadius: 10, fontSize: "1rem", fontFamily: "inherit",
        }}
      />
    </div>
  );
}

function SelectField({ label, name, required, options }: {
  label: string; name: string; required?: boolean; options: { value: string; label: string }[];
}) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <label htmlFor={name} style={{ display: "block", marginBottom: ".5rem", fontWeight: 500, color: "#555" }}>
        {label}
      </label>
      <select id={name} name={name} required={required}
        style={{
          width: "100%", padding: ".8rem 1rem", border: "2px solid #e0e0e0",
          borderRadius: 10, fontSize: "1rem", fontFamily: "inherit",
        }}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}
