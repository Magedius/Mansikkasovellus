"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-strawberry-500 text-white shadow-lg">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-90">
          <span className="text-2xl">🍓</span>
          <span>Mansikkamäki</span>
        </Link>

        {session && (
          <div className="flex items-center gap-4">
            {session.user.role === "STAFF" && (
              <Link
                href="/staff"
                className="text-sm bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-full transition-colors"
              >
                Hallinta
              </Link>
            )}
            <span className="text-sm hidden sm:inline opacity-90">
              {session.user.name}
            </span>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="text-sm bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-full transition-colors"
            >
              Kirjaudu ulos
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
