import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./componant/Navbar";
import EPaperProvider from "./componant/EPaperProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Satyam | Full-Stack Developer",
  description:
    "Satyam is a Full-Stack Developer specializing in React, Next.js, and building scalable, performant web applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <EPaperProvider>
          <Navbar />
          <main className="pt-16 min-h-screen">{children}</main>
        </EPaperProvider>
      </body>
    </html>
  );
}