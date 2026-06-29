import { Shippori_Mincho, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const shippori = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-shippori",
  display: "swap",
});

const noto = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata = {
  title: "旅の音 | 静かな日本を、ゆっくりと旅する",
  description:
    "旅の音は、温泉、古い町並み、ローカル線の旅をゆっくり楽しむための旅行プランをご提案します。混雑した観光ではなく、土地の時間に合わせた旅を。",
  keywords: [
    "旅の音",
    "国内旅行",
    "温泉旅行",
    "ローカル線",
    "一人旅",
    "ゆっくり旅行",
    "日本旅行",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body
        className={`${shippori.variable} ${noto.variable} font-body bg-paper text-ink antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
