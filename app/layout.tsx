import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eizora Game Studio — Build Worlds. Make Games.",
  description: "A browser-based 2D game creation studio by Eizora Labs.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
