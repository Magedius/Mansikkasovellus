import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Navbar from "@/components/Navbar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-leaf-50 border-t border-leaf-200 py-4 text-center text-sm text-leaf-600 select-none">
        🍓 Päiväkoti Mansikkamäki 🌿 Portaali vanhemmille ja henkilökunnalle ☀️
      </footer>
    </div>
  );
}
