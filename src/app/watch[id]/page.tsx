import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase, VideoRecord } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function WatchPage({ params }: { params: { id: string } }) {
  const { data } = await supabase
    .from("videos")
    .select("*, channels(id, name, avatar_url, subscribers_count)")
    .eq("id", params.id)
    .single();

  if (!data) return notFound();
  const video = data as VideoRecord;

  const { data: comments } = await supabase
    .from("comments")
    .select("*")
    .eq("video_id", video.id)
    .order("created_at", { ascending: false });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 space-y-4">
        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
          <video
            src={video.video_url}
            poster={video.thumbnail_url || undefined}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="text-xl font-bold">{video.title}</h1>
        <div className="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-neutral-800">
          <div>
            <p className="font-semibold text-sm">{video.channels?.name || "قناة"}</p>
            <p className="text-xs text-neutral-400">
              {(video.channels?.subscribers_count || 0).toLocaleString("en-US")} مشترك
            </p>
          </div>
          <div className="text-xs text-neutral-400">
            {video.views_count.toLocaleString("en-US")} مشاهدة • {video.likes_count.toLocaleString("en-US")} إعجاب
          </div>
        </div>

        <div className="rounded-xl bg-[#1f1f1f] p-4 text-sm text-neutral-300 whitespace-pre-line">
          {video.description || "لا يوجد وصف إضافي لهذا الفيديو."}
        </div>

        <div className="pt-2 space-y-3">
          <h2 className="font-bold">التعليقات ({comments?.length || 0})</h2>
          {(comments || []).map((c: any) => (
            <div key={c.id} className="rounded-xl bg-[#1a1a1a] p-3 text-sm">
              <p className="font-semibold text-xs text-neutral-300 mb-1">{c.author_name}</p>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </div>

      <aside className="lg:col-span-4 space-y-3">
        <Link href="/" className="text-sm text-blue-400 hover:underline block">
          ← العودة إلى الرئيسية
        </Link>
        <div className="rounded-xl border border-neutral-800 bg-[#181818] p-4 text-xs text-neutral-400 leading-relaxed">
          هذا المشغّل يبث الفيديو مباشرة من استضافتك الخاصة بصوت وصورة حقيقيين وبدون أي إعلانات.
        </div>
      </aside>
    </div>
  );
}
