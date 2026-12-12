import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles/globals.css";
import "./styles/projects.css";
import "./styles/sky.css";
import "./styles/experience.css";
import "./styles/recognition.css";
import "./styles/fall.css";

export const metadata: Metadata = {
  title: "Siam's portfolio",
  description: "Abdullah Al Siam builds companies. Co-founder of Keepwell. Founded a content agency for 8 SME clients. Built and sold a real estate brokerage.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
