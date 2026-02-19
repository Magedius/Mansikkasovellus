"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import StrawberryDecoration from "./StrawberryDecoration";

interface AuthFormProps {
  mode: "login" | "register";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "register") {
        if (password !== confirmPassword) {
          setError("Salasanat eivät täsmää");
          setLoading(false);
          return;
        }

        if (password.length < 8) {
          setError("Salasanan on oltava vähintään 8 merkkiä");
          setLoading(false);
          return;
        }

        const res = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, confirmPassword }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.error?.message || "Rekisteröinti epäonnistui");
          setLoading(false);
          return;
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Virheellinen sähköposti tai salasana");
        setLoading(false);
        return;
      }

      // Fetch session to get role for redirect
      const sessionRes = await fetch("/api/auth/session");
      const session = await sessionRes.json();

      if (session?.user?.role === "STAFF") {
        router.push("/staff");
      } else {
        router.push("/parent");
      }
    } catch {
      setError("Jokin meni pieleen. Yritä uudelleen.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-strawberry-50 to-cream-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🍓</div>
          <h1 className="text-3xl font-extrabold text-strawberry-700">
            Päiväkoti Mansikkamäki
          </h1>
          <p className="text-gray-500 mt-2">
            {mode === "login" ? "Tervetuloa! Kirjaudu sisään." : "Luo uusi tili"}
          </p>
          <div className="mt-4">
            <StrawberryDecoration size="sm" />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg border border-strawberry-100 p-8 space-y-5"
        >
          {error && (
            <div className="bg-strawberry-50 border border-strawberry-200 text-strawberry-700 rounded-xl px-4 py-3 text-sm">
              {error}
            </div>
          )}

          {mode === "register" && (
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                Nimi
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-strawberry-300 transition-colors"
                placeholder="Matti Meikäläinen"
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
              Sähköposti
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-strawberry-300 transition-colors"
              placeholder="nimi@esimerkki.fi"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
              Salasana
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-strawberry-300 transition-colors"
              placeholder={mode === "register" ? "Vähintään 8 merkkiä" : "••••••••"}
            />
          </div>

          {mode === "register" && (
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-1">
                Vahvista salasana
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-strawberry-300 focus:border-strawberry-300 transition-colors"
                placeholder="Kirjoita salasana uudelleen"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-strawberry-500 hover:bg-strawberry-600 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? "Odota..."
              : mode === "login"
                ? "Kirjaudu sisään"
                : "Rekisteröidy"}
          </button>

          <p className="text-center text-sm text-gray-500">
            {mode === "login" ? (
              <>
                Eikö vielä tiliä?{" "}
                <Link href="/register" className="text-strawberry-600 hover:underline font-semibold">
                  Rekisteröidy täältä
                </Link>
              </>
            ) : (
              <>
                Onko jo tili?{" "}
                <Link href="/login" className="text-strawberry-600 hover:underline font-semibold">
                  Kirjaudu sisään
                </Link>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
