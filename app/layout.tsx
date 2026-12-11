import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles/globals.css";
import "./styles/projects.css";
import "./styles/sky.css";
import "./styles/experience.css";
import "./styles/fall.css";

export const metadata: Metadata = {
  title: "Abdullah Al Siam | Founder & Builder",
  description: "Abdullah Al Siam builds companies. Co-founder of eReport. Built and sold a real estate brokerage. Took a content studio past 2 million views.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
