import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Toaster } from "sonner"; // ✅ FIXED IMPORT

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI Career Coach | Smart Guidance for Your Future",
  description:
    "Your personal AI-powered mentor for career growth, interview prep, and skill building — designed to help you reach your goals with confidence.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider appearance={{ baseTheme: dark }}>
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* ✅ HEADER */}
            <Header />

            {/* ✅ MAIN CONTENT */}
            <main className="min-h-screen">{children}</main>

            {/* ✅ TOASTER */}
            <Toaster richColors />

            {/* ✅ FOOTER */}
            <footer className="bg-gradient-to-r from-[#4C1D95] via-[#6D28D9] to-[#C026D3] py-3 relative">
              <div className="container mx-auto px-3 text-center">
                <div className="inline-block px-5 py-2 bg-white/10 backdrop-blur-md rounded-2xl shadow-md transform transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[#C026D3]/40">
                  <p className="text-white text-sm font-medium tracking-wide">
                    Crafted with{" "}
                    <span className="text-[#FFD700] animate-pulse">💖</span> by{" "}
                    <span className="bg-gradient-to-r from-[#FDE68A] via-[#FBBF24] to-[#F59E0B] bg-clip-text text-transparent font-semibold">
                      Ravi Kumar
                    </span>
                  </p>
                  <p className="text-gray-200 text-[10px] mt-1">
                    © 2025 All Rights Reserved
                  </p>
                </div>
              </div>
            </footer>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}




