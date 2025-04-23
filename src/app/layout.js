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
  description: "Add your daily collection of shop to database and take daily data and manage your business",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <StoreProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <ToastContainer
            position="bottom-right" // ✅ Correct Position
            autoClose={5000}
            closeOnClick={true}
            rtl={false}
            pauseOnFocusLoss
            draggable={true} // ✅ Fixed Syntax
            pauseOnHover
            theme="colored"
            transition={Bounce} // ✅ Imported Bounce
          /> 
           <Navbar />
          {children}
          <SpeedInsights />
          <Analytics />
        </body>
      </StoreProvider>

    </html>
  );
}
