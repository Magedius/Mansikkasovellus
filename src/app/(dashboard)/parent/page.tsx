"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import AnnouncementCard from "@/components/AnnouncementCard";
import StrawberryDecoration from "@/components/StrawberryDecoration";

interface Announcement {
  id: string;
  title: string;
  content: string;
  emoji: string;
  createdAt: string;
  author: { name: string };
}

export default function ParentDashboard() {
  const { data: session } = useSession();
  const router = useRouter();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user.role === "STAFF") {
      router.push("/staff");
      return;
    }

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

    fetchAnnouncements();
  }, [session, router]);

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-gray-800">
          🌿 Ilmoitukset
        </h1>
        <p className="text-gray-500 mt-2">
          Ajankohtaiset tiedotteet päiväkoti Mansikkamäestä
        </p>
        <div className="mt-3">
          <StrawberryDecoration size="sm" />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="text-4xl mb-4 animate-bounce">🍓</div>
          <p className="text-gray-400">Ladataan tiedotteita...</p>
        </div>
      ) : announcements.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-strawberry-100">
          <div className="text-4xl mb-4">🌸</div>
          <p className="text-gray-500">
            Ei vielä ilmoituksia — tarkista myöhemmin!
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
            />
          ))}
        </div>
      )}
    </div>
  );
}
