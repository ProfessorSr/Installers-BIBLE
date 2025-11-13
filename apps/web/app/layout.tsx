import React from "react";

export const metadata = {
  title: "Installers BIBLE",
  description: "The definitive platform for professional car audio & alarm installers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-zinc-100">
        {children}
      </body>
    </html>
  );
}
