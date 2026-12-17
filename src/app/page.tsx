import Link from "next/link";
import { supabase, VideoRecord } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { data } = await supabase
    .from("videos")
    .select("*, channels(id, name, avatar_url, subscribers_count)")
    .order("created_at", { ascending: false })
    .limit(24);

  const videos = (data || []) as VideoRecord[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">أحدث الفيديوهات</h1>
        <span className="text-xs text-neutral-400">{videos.length} فيديو</span>
      </div>

      {videos.length === 0 ? (
        <div className="rounded-2xl border border-neutral-800 bg-[#1a1a1a] p-10 text-center space-y-3">
          <p className="text-neutral-300 font-medium">لا توجد فيديوهات بعد في قاعدة البيانات.</p>
          <p className="text-sm text-neutral-400">ابدأ برفع أول فيديو خاص بك من زر رفع فيديو أعلى الشاشة.</p>
          <Link
            href="/upload"
            className="inline-block mt-2 px-5 py-2 rounded-full bg-[#ff0000] text-white text-sm font-semibold hover:bg-red-700"
          >
            رفع أول فيديو
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {videos.map((v) => (
            <Link key={v.id} href={`/watch/${v.id}`} className="group block">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-neutral-800">
                {v.thumbnail_url ? (
                  <img
                    src={v.thumbnail_url}
                    alt={v.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-500 text-3xl">▶</div>
                )}
                <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-black/80 text-[11px] font-mono">
                  {v.duration}
                </span>
              </div>
              <h2 className="mt-2.5 text-sm font-semibold line-clamp-2 group-hover:text-blue-400 transition">
                {v.title}
              </h2>
              <p className="text-xs text-neutral-400 mt-1">{v.channels?.name || "قناة"}</p>
              <p className="text-xs text-neutral-500 mt-0.5">{v.views_count.toLocaleString("en-US")} مشاهدة</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
