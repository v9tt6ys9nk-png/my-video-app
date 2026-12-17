"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function UploadPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("عام");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !title.trim()) {
      setError("أدخل عنوان الفيديو واختر ملف الفيديو.");
      return;
    }

    setLoading(true);
    setError("");

    const filePath = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const { error: uploadErr } = await supabase.storage.from("videos").upload(filePath, file);
    if (uploadErr) {
      setError(uploadErr.message);
      setLoading(false);
      return;
    }

    const { data: pub } = supabase.storage.from("videos").getPublicUrl(filePath);
    const { data: inserted, error: dbErr } = await supabase
      .from("videos")
      .insert({
        title: title.trim(),
        category,
        description: description.trim(),
        video_url: pub.publicUrl,
        duration: "00:00"
      })
      .select()
      .single();

    if (dbErr || !inserted) {
      setError(dbErr?.message || "تعذر حفظ بيانات الفيديو.");
      setLoading(false);
      return;
    }

    router.push(`/watch/${inserted.id}`);
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-5">رفع فيديو جديد</h1>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-neutral-800 bg-[#1a1a1a] p-6">
        <div>
          <label className="block text-sm mb-1.5">عنوان الفيديو</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full rounded-xl bg-[#0f0f0f] border border-neutral-700 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm mb-1.5">التصنيف</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl bg-[#0f0f0f] border border-neutral-700 px-3 py-2 text-sm"
          >
            <option value="عام">عام</option>
            <option value="تقنية">تقنية</option>
            <option value="ألعاب">ألعاب</option>
            <option value="سفر">سفر</option>
            <option value="بودكاست">بودكاست</option>
            <option value="رياضة">رياضة</option>
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1.5">ملف الفيديو (MP4 / WebM / MOV)</label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            required
            className="w-full text-xs text-neutral-400"
          />
        </div>
        <div>
          <label className="block text-sm mb-1.5">الوصف</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl bg-[#0f0f0f] border border-neutral-700 px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-full bg-[#ff0000] hover:bg-red-700 disabled:opacity-50 text-white font-semibold text-sm transition"
        >
          {loading ? "جاري الرفع..." : "نشر الفيديو"}
        </button>
      </form>
    </div>
  );
}
