"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { navItems } from "@/lib/data";

/**
 * Sticky navbar with scroll-responsive background,
 * mobile hamburger menu, and dark mode toggle.
 */
export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = isMobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isMobileOpen]);

    const handleNavClick = (href: string) => {
        setIsMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <motion.header
            className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${isScrolled ? "glass-nav py-3" : "py-5"
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <nav
                className="section-container flex items-center justify-between"
                role="navigation"
                aria-label="Main navigation"
            >
                {/* Logo */}
                <a
                    href="#hero"
                    onClick={(e) => {
                        e.preventDefault();
                        handleNavClick("#hero");
                    }}
                    className="focus-ring relative z-50 text-xl font-bold tracking-tight"
                >
                    Ammar
                    <span className="text-bronze">.</span>
                </a>

                {/* Desktop Links */}
                <ul className="hidden items-center gap-8 md:flex">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(item.href);
                                }}
                                className="focus-ring relative text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)] rounded px-1 py-1"
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Right controls */}
                <div className="flex items-center gap-3">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="focus-ring rounded-lg p-2 text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text)] hover:bg-[var(--color-bg-secondary)]"
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    >
                        {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        className="focus-ring relative z-50 rounded-lg p-2 md:hidden"
                        aria-label="Toggle menu"
                        aria-expanded={isMobileOpen}
                    >
                        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <motion.div
                className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-[var(--color-bg)] md:hidden ${isMobileOpen ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                initial={false}
                animate={{
                    opacity: isMobileOpen ? 1 : 0,
                    y: isMobileOpen ? 0 : -20,
                }}
                transition={{ duration: 0.3 }}
            >
                <ul className="flex flex-col items-center gap-8">
                    {navItems.map((item, i) => (
                        <motion.li
                            key={item.href}
                            initial={{ opacity: 0, y: 20 }}
                            animate={
                                isMobileOpen
                                    ? { opacity: 1, y: 0, transition: { delay: i * 0.1 } }
                                    : { opacity: 0, y: 20 }
                            }
                        >
                            <a
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleNavClick(item.href);
                                }}
                                className="text-2xl font-medium transition-colors hover:text-bronze"
                            >
                                {item.label}
                            </a>
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        </motion.header>
    );
}
