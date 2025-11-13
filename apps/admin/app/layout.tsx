import React from "react";

export const metadata = {
  title: "Installers BIBLE Admin",
  description: "Internal control panel for Installers BIBLE content & operations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-100">
        <main className="flex min-h-screen">
          <aside className="w-64 border-r border-zinc-800 p-4">
            <h1 className="font-bold mb-6">Admin Panel</h1>
            <nav className="space-y-2 text-sm">
              <div>Dashboard</div>
              <div>Content</div>
              <div>Users</div>
              <div>Shops</div>
              <div>Analytics</div>
            </nav>
          </aside>
          <section className="flex-1 p-8">
            {children}
          </section>
        </main>
      </body>
    </html>
  );
}
