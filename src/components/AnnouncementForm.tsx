"use client";

import { useState } from "react";

const EMOJI_OPTIONS = ["🍓", "☀️", "🎨", "🌿", "⭐", "❤️", "🌈", "📚", "🎵", "🦋"];

interface AnnouncementFormProps {
  initial?: {
    title: string;
    content: string;
    emoji: string;
  };
  onSave: (data: { title: string; content: string; emoji: string }) => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function AnnouncementForm({
  initial,
  onSave,
  onCancel,
  loading = false,
}: AnnouncementFormProps) {
  const [title, setTitle] = useState(initial?.title || "");
  const [content, setContent] = useState(initial?.content || "");
  const [emoji, setEmoji] = useState(initial?.emoji || "🍓");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSave({ title: title.trim(), content: content.trim(), emoji });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-strawberry-100 shadow-sm p-6 space-y-4"
    >
      <h3 className="font-bold text-lg text-gray-800">
        {initial ? "Muokkaa tiedotetta" : "Uusi tiedote"} 📝
      </h3>

      <div>
        <label htmlFor="emoji" className="block text-sm font-semibold text-gray-700 mb-2">
          Kuvake
        </label>
        <div className="flex gap-2 flex-wrap">
          {EMOJI_OPTIONS.map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => setEmoji(e)}
              className={`text-2xl p-2 rounded-xl transition-all ${
                emoji === e
                  ? "bg-strawberry-100 ring-2 ring-strawberry-400 scale-110"
                  : "hover:bg-gray-100"
              }`}
              aria-label={`Valitse kuvake ${e}`}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-1">
          Otsikko
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          maxLength={200}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-strawberry-300 transition-colors"
          placeholder="Esim. Kevätjuhla lähestyy!"
        />
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-semibold text-gray-700 mb-1">
          Sisältö
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          maxLength={5000}
          rows={5}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-strawberry-300 transition-colors resize-y"
          placeholder="Kirjoita tiedotteen sisältö..."
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading || !title.trim() || !content.trim()}
          className="bg-strawberry-500 hover:bg-strawberry-600 text-white font-bold px-6 py-2.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Tallennetaan..." : "Tallenna"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="border border-gray-200 hover:bg-gray-50 text-gray-600 font-semibold px-6 py-2.5 rounded-xl transition-colors"
        >
          Peruuta
        </button>
      </div>
    </form>
  );
}
