import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "منصتي - تطبيق فيديو بدون إعلانات",
  description: "منصة فيديو خاصة مبنية بـ Next.js و Supabase بدون إعلانات."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-[#0f0f0f] text-[#f1f1f1]">
        <header className="sticky top-0 z-40 h-14 bg-[#0f0f0f]/95 backdrop-blur border-b border-neutral-800 px-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="w-8 h-6 rounded-lg bg-[#ff0000] flex items-center justify-center text-white text-xs">▶</span>
            <span>منصتي</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              بدون إعلانات
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/upload"
              className="px-4 py-1.5 rounded-full bg-[#272727] hover:bg-[#3a3a3a] text-sm font-medium transition"
            >
              + رفع فيديو
            </Link>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
