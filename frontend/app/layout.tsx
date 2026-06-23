import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "Shiko LMS",
  description: "Learning Management System frontend for Shiko microservices"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

