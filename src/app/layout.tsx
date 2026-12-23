import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sahil Kumar - Chief Technology Officer @ Blend",
  metadataBase: new URL("https://codewsahil.vercel.app"),
  openGraph: {
    title: "Sahil Kumar - Chief Technology Officer @ Blend",
    description: "I design systems that don't break when everyone shows up at once.",
    images: ["/profile.jpg"],
    type: "profile",
  },
  description: "CTO at Blend. I design systems that don't break when everyone shows up at once: 300,000+ people, zero double bookings, zero-downtime deploys.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
