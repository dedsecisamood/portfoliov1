import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles/globals.css";
import "./styles/projects.css";
import "./styles/sky.css";
import "./styles/experience.css";
import "./styles/fall.css";

export const metadata: Metadata = {
  title: "Abdullah Al Siam | Founder & Builder",
  description: "Siam builds companies in Bangladesh: eReport, Hello Studios and Barishal Properties. Founder, builder and Computer Engineering student.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
