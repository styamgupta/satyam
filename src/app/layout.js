import { Analytics } from '@vercel/analytics/next';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./componant/Navbar";
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import StoreProvider from './componant/StoreProvider';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Inventory",
  description: "Add your file to database and take daily data and manage time and see pdf images in dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <StoreProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <ToastContainer
            position="bottom-right"
            autoClose={3000}
            closeOnClick={true}
            rtl={false}
            pauseOnFocusLoss
            draggable={true}
            pauseOnHover
            theme="colored"
            transition={Bounce}
          /> 
          <Navbar/>
          <main className="pt-16 min-h-screen"> {/* Added padding-top equal to navbar height */}
            {children}
          </main>
          <SpeedInsights />
          <Analytics />
        </body>
      </StoreProvider>
    </html>
  )
}