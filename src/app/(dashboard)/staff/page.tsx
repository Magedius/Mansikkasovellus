"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AnnouncementCard from "@/components/AnnouncementCard";
import AnnouncementForm from "@/components/AnnouncementForm";
import StrawberryDecoration from "@/components/StrawberryDecoration";

interface Announcement {
  id: string;
  title: string;
  content: string;
  emoji: string;
  createdAt: string;
  author: { name: string };
}

export default function StaffDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (status === "loading") return;
    if (session?.user.role !== "STAFF") {
      router.push("/parent");
      return;
    }
    fetchAnnouncements();
  }, [session, status, router]);

  async function fetchAnnouncements() {
    try {
      const res = await fetch("/api/announcements");
      const data = await res.json();
      if (data.data) {
        setAnnouncements(data.data);
      }
    } catch {
      // Silently handle fetch errors
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(formData: { title: string; content: string; emoji: string }) {
    setSaving(true);
    try {
      const res = await fetch("/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setShowForm(false);
        await fetchAnnouncements();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdate(formData: { title: string; content: string; emoji: string }) {
    if (!editingId) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/announcements/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setEditingId(null);
        await fetchAnnouncements();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Haluatko varmasti poistaa tämän tiedotteen?")) return;

    try {
      const res = await fetch(`/api/announcements/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        await fetchAnnouncements();
      }
    } catch {
      // Silently handle errors
    }
  }

  const editingAnnouncement = editingId
    ? announcements.find((a) => a.id === editingId)
    : null;

  if (status === "loading" || (session?.user.role !== "STAFF")) {
    return null;
  }

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-gray-800">
          🎨 Hallinnoi tiedotteita
        </h1>
        <p className="text-gray-500 mt-2">
          Luo, muokkaa ja poista päiväkodin tiedotteita
        </p>
        <div className="mt-3">
          <StrawberryDecoration size="sm" />
        </div>
      </div>

      {/* Create / Edit Form */}
      {showForm && !editingId && (
        <div className="mb-6">
          <AnnouncementForm
            onSave={handleCreate}
            onCancel={() => setShowForm(false)}
            loading={saving}
          />
        </div>
      )}

      {editingId && editingAnnouncement && (
        <div className="mb-6">
          <AnnouncementForm
            initial={{
              title: editingAnnouncement.title,
              content: editingAnnouncement.content,
              emoji: editingAnnouncement.emoji,
            }}
            onSave={handleUpdate}
            onCancel={() => setEditingId(null)}
            loading={saving}
          />
        </div>
      )}

      {!showForm && !editingId && (
        <div className="mb-6">
          <button
            onClick={() => setShowForm(true)}
            className="bg-strawberry-500 hover:bg-strawberry-600 text-white font-bold px-6 py-3 rounded-xl transition-colors shadow-sm hover:shadow-md"
          >
            + Luo uusi tiedote
          </button>
        </div>
      )}

      {/* Announcements List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-4 animate-bounce">🍓</div>
          <p className="text-gray-400">Ladataan tiedotteita...</p>
        </div>
      ) : announcements.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-strawberry-100">
          <div className="text-4xl mb-4">📝</div>
          <p className="text-gray-500">
            Ei vielä tiedotteita. Luo ensimmäinen tiedote!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {announcements.map((a) => (
            <AnnouncementCard
              key={a.id}
              id={a.id}
              title={a.title}
              content={a.content}
              emoji={a.emoji}
              createdAt={a.createdAt}
              authorName={a.author.name}
              onEdit={(id) => {
                setShowForm(false);
                setEditingId(id);
              }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
