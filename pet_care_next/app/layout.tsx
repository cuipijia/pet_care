import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "萌宠洗护 | 专业宠物美容护理",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          .hero-cta:hover{transform:translateY(-2px) !important;box-shadow:0 6px 20px rgba(0,0,0,.3) !important}
          @media(max-width:900px){
            .resp-grid{grid-template-columns:1fr !important;gap:2rem !important}
            .resp-grid-2{grid-template-columns:1fr !important;gap:2rem !important}
            .resp-features{grid-template-columns:1fr !important}
          }
          @media(max-width:768px){
            section{padding:4rem 1.5rem !important}
            .section-title h2{font-size:2rem !important}
            #home h1{font-size:2rem !important}
            #home p{font-size:1rem !important}
          }
          @media(max-width:480px){
            section{padding:3rem 1rem !important}
            #home h1{font-size:1.5rem !important}
          }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
