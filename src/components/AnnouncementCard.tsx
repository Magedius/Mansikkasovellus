"use client";

interface AnnouncementCardProps {
  id: string;
  title: string;
  content: string;
  emoji: string;
  createdAt: string;
  authorName: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function AnnouncementCard({
  id,
  title,
  content,
  emoji,
  createdAt,
  authorName,
  onEdit,
  onDelete,
}: AnnouncementCardProps) {
  const date = new Date(createdAt).toLocaleDateString("fi-FI", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <article className="bg-white rounded-2xl border border-strawberry-100 shadow-sm hover:shadow-md transition-shadow p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden="true">{emoji}</span>
          <div>
            <h3 className="font-bold text-lg text-gray-800">{title}</h3>
            <p className="text-sm text-gray-400">
              {authorName} &middot; {date}
            </p>
          </div>
        </div>

        {(onEdit || onDelete) && (
          <div className="flex gap-2 shrink-0">
            {onEdit && (
              <button
                onClick={() => onEdit(id)}
                className="text-sm bg-leaf-50 hover:bg-leaf-100 text-leaf-600 px-3 py-1.5 rounded-lg transition-colors"
                aria-label={`Muokkaa tiedotetta: ${title}`}
              >
                Muokkaa
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(id)}
                className="text-sm bg-strawberry-50 hover:bg-strawberry-100 text-strawberry-600 px-3 py-1.5 rounded-lg transition-colors"
                aria-label={`Poista tiedote: ${title}`}
              >
                Poista
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 text-gray-600 leading-relaxed whitespace-pre-wrap">
        {content}
      </div>
    </article>
  );
}
