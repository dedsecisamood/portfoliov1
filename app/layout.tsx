import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles/globals.css";
import "./styles/projects.css";
import "./styles/sky.css";
import "./styles/experience.css";
import "./styles/fall.css";

export const metadata: Metadata = {
  title: "Siam | Founder & Builder from Barishal",
  description: "I’m Abdullah Al Siam. I build companies from Barishal, Bangladesh. Co-founder of eReport. Built and sold a real estate brokerage. Ran a content studio past 2 million views.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
