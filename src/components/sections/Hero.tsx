"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Typewriter } from "@/components/ui/Typewriter";

/**
 * Full-screen Hero section with bold typography,
 * minimal design, and navigation buttons.
 */
export function Hero() {
    const handleScrollTo = (id: string) => {
        const element = document.querySelector(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="hero"
            className="relative flex min-h-screen items-center justify-center overflow-hidden"
            aria-label="Hero"
        >
            {/* Animated Background Shapes */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {/* Gradient orb 1 */}
                <motion.div
                    className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full opacity-20"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(193,155,109,0.4) 0%, transparent 70%)",
                    }}
                    animate={{
                        x: [0, 30, 0],
                        y: [0, -20, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                {/* Gradient orb 2 */}
                <motion.div
                    className="absolute -bottom-48 -left-48 h-[600px] w-[600px] rounded-full opacity-10"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(30,41,59,0.6) 0%, transparent 70%)",
                    }}
                    animate={{
                        x: [0, -20, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.15, 1],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            "linear-gradient(var(--color-text) 1px, transparent 1px), linear-gradient(90deg, var(--color-text) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            {/* Content */}
            <div className="section-container relative z-10 text-center">
                {/* Main Name - Very Large & Bold */}
                <motion.h1
                    className="text-6xl font-black tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="text-gradient">Ammar Abdullah</span>
                </motion.h1>

                {/* Subheading */}
                <motion.div
                    className="mt-6 text-xl font-medium text-bronze sm:text-2xl md:text-3xl h-10 sm:h-12 md:h-14 flex items-center justify-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <Typewriter
                        phrases={[
                            "Computer Science Student at VIT Vellore",
                            "Senior Core CSI VIT"
                        ]}
                        typingSpeed={80}
                        deletingSpeed={40}
                        pauseDuration={3000}
                    />
                </motion.div>

                {/* Short Description */}
                <motion.p
                    className="mx-auto mt-6 max-w-2xl text-lg text-[var(--color-text-secondary)] sm:text-xl leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    Building intelligent systems and growing as a developer through continuous learning and hands-on innovation.
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <motion.button
                onClick={() => handleScrollTo("#about")}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--color-text-secondary)] transition-colors hover:text-bronze"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 8, 0] }}
                transition={{
                    opacity: { delay: 1.2, duration: 0.5 },
                    y: { delay: 1.2, duration: 2, repeat: Infinity, ease: "easeInOut" },
                }}
                aria-label="Scroll to About section"
            >
                <ChevronDown size={28} />
            </motion.button>
        </section>
    );
}
