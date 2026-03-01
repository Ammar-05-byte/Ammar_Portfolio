import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "Ammar. | Web Developer & Designer",
    description: "Portfolio of Ammar, a professional web developer and designer building modern digital experiences.",
    keywords: ["Ammar", "Web Developer", "Frontend Developer", "Next.js", "React", "Portfolio"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning className="scroll-smooth">
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            if (history.scrollRestoration) {
                                history.scrollRestoration = 'manual';
                            }
                            window.scrollTo(0, 0);
                        `,
                    }}
                />
            </head>
            <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
                <ThemeProvider>
                    <Navbar />
                    {children}
                    <Footer />
                </ThemeProvider>
                <Analytics />
            </body>
        </html>
    );
}
