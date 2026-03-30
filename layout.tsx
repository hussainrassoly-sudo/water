import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Challenger Metal Recycling | Scrap Metal Perth & WA",
  description: "Industrial scrap metal recycling across Perth and WA. Fast quotes, strong prices, and reliable pickup for scrap metal, vehicles, machinery, and equipment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
