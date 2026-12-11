import { Geist, Noto_Nastaliq_Urdu } from "next/font/google";
import { LanguageProvider } from "@/components/language-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

// Font 1: Geist for English and numbers.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Font 2: Noto Nastaliq Urdu, used only when the page is in Urdu (dir="rtl").
// preload is off so English visitors do not download this large font.
const notoUrdu = Noto_Nastaliq_Urdu({
  variable: "--font-noto-urdu",
  subsets: ["arabic"],
  preload: false,
});

export const metadata = {
  title: "TameerRadar | Machines, materials and contractors in Pakistan",
  description:
    "AI construction planner and marketplace for Pakistan: what you need, where to get it, and when to buy.",
};

// Root layout: wraps every page with the language provider, navbar and footer.
// <html lang dir> starts as English and is updated by LanguageProvider when the user picks Urdu.
export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={`${geistSans.variable} ${notoUrdu.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <LanguageProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
