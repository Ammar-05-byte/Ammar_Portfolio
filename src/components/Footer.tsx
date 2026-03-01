"use client";

import { Github, Linkedin, ArrowUp } from "lucide-react";
import { socialLinks } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
    github: <Github size={20} />,
    linkedin: <Linkedin size={20} />,
};

/**
 * Minimal footer with social links, back-to-top, and copyright.
 */
export function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
            <div className="section-container flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
                {/* Brand */}
                <div className="text-center sm:text-left">
                    <p className="font-semibold">
                        Ammar<span className="text-bronze">.</span>
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                        &copy; {new Date().getFullYear()} All rights reserved.
                    </p>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-4">
                    {socialLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-ring rounded-lg p-2 text-[var(--color-text-secondary)] transition-colors hover:text-bronze"
                            aria-label={link.name}
                        >
                            {iconMap[link.icon]}
                        </a>
                    ))}

                    {/* Divider */}
                    <div className="mx-2 h-6 w-px bg-[var(--color-border)]" />

                    {/* Back to top */}
                    <button
                        onClick={scrollToTop}
                        className="focus-ring rounded-lg p-2 text-[var(--color-text-secondary)] transition-colors hover:text-bronze"
                        aria-label="Back to top"
                    >
                        <ArrowUp size={20} />
                    </button>
                </div>
            </div>
        </footer>
    );
}
