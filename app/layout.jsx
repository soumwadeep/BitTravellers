import { Inter } from "next/font/google";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import Loading from "./loading";
import BootstrapClient from "@/components/BootstrapClient";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Welcome To Bit Travellers",
  description:
    "Bit Travellers: Your ultimate travel companion, offering budget-friendly suggestions and seamless booking for flights, trains, and more—all at your fingertips.",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className="container">
          <Suspense fallback={<Loading />}>
            <Navbar />
            <div className="mt-5">{children}</div>
          </Suspense>
          <Footer />
        </main>
        <BootstrapClient />
      </body>
    </html>
  );
}
