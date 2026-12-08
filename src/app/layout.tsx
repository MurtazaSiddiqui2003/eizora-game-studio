import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eizora Game Studio",
  description: "A creative workspace for building and exporting 2D games.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
