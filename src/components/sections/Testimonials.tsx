"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { testimonials } from "@/lib/data";

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    // Auto advance
    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const next = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0,
            scale: 0.95,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 100 : -100,
            opacity: 0,
            scale: 0.95,
        }),
    };

    return (
        <section id="testimonials" className="bg-[var(--color-bg-secondary)] py-24 sm:py-32">
            <div className="section-container">
                <SectionHeading
                    title="Client Feedback"
                    subtitle="What people say about working with me"
                />

                <AnimatedSection className="mx-auto mt-16 max-w-4xl px-4 sm:px-12 relative">
                    {/* Controls - Desktop */}
                    <button
                        onClick={prev}
                        className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-text-secondary)] shadow-sm transition-all hover:bg-bronze hover:text-white hover:border-bronze focus-ring z-10"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        onClick={next}
                        className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-text-secondary)] shadow-sm transition-all hover:bg-bronze hover:text-white hover:border-bronze focus-ring z-10"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Carousel */}
                    <div className="relative h-[400px] sm:h-[300px] w-full overflow-hidden">
                        <AnimatePresence initial={false} custom={direction}>
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.2 },
                                    scale: { duration: 0.2 }
                                }}
                                className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-[var(--color-card)] rounded-3xl border border-[var(--color-border)] shadow-sm"
                            >
                                <Quote className="mb-6 h-12 w-12 text-bronze/40" />
                                <p className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed italic text-[var(--color-text)]">
                                    &quot;{testimonials[currentIndex].content}&quot;
                                </p>
                                <div className="mt-8 flex items-center gap-4">
                                    <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-bronze p-1">
                                        <Image
                                            src={testimonials[currentIndex].avatar}
                                            alt={testimonials[currentIndex].name}
                                            fill
                                            className="rounded-full object-cover"
                                        />
                                    </div>
                                    <div className="text-left">
                                        <p className="font-bold">{testimonials[currentIndex].name}</p>
                                        <p className="text-sm text-[var(--color-text-secondary)]">
                                            {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Indicators */}
                    <div className="mt-8 flex justify-center gap-2">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => {
                                    setDirection(i > currentIndex ? 1 : -1);
                                    setCurrentIndex(i);
                                }}
                                className={`h-2.5 rounded-full transition-all duration-300 ${i === currentIndex ? "bg-bronze w-8" : "bg-[var(--color-border)] w-2.5 hover:bg-bronze/50"
                                    }`}
                                aria-label={`Go to testimonial ${i + 1}`}
                            />
                        ))}
                    </div>

                    {/* Controls - Mobile Only */}
                    <div className="mt-6 flex justify-center gap-4 sm:hidden">
                        <button
                            onClick={prev}
                            className="h-10 w-10 flex items-center justify-center rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-text-secondary)] shadow-sm"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={next}
                            className="h-10 w-10 flex items-center justify-center rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-text-secondary)] shadow-sm"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}
