"use client";

import { MapPin, Mail } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function Contact() {
    const handleSendMessage = () => {
        window.open("https://gmail.com", "_blank");
    };

    return (
        <section id="contact" className="py-24 sm:py-32 relative overflow-hidden" aria-label="Contact">
            {/* Background decoration */}
            <div className="absolute right-0 top-0 -translate-y-1/4 translate-x-1/4 h-[600px] w-[600px] rounded-full bg-bronze/5 blur-3xl pointer-events-none" />

            <div className="section-container relative z-10">
                <SectionHeading
                    title="Get In Touch"
                    subtitle="Let's connect and create something amazing together"
                />

                <div className="mt-16 max-w-2xl mx-auto">
                    <AnimatedSection direction="up">
                        <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 sm:p-12">
                            <div className="space-y-8">
                                {/* Email */}
                                <div className="flex items-center gap-4">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-bronze/10 text-bronze">
                                        <Mail size={26} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-[var(--color-text-secondary)]">Email</p>
                                        <a href="mailto:ammarabdullah781@gmail.com" className="text-lg font-medium hover:text-bronze transition-colors">
                                            ammarabdullah781@gmail.com
                                        </a>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="flex items-center gap-4">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-bronze/10 text-bronze">
                                        <MapPin size={26} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-[var(--color-text-secondary)]">Location</p>
                                        <p className="text-lg font-medium">Vellore, Tamil Nadu</p>
                                    </div>
                                </div>

                                {/* Send Message Button */}
                                <button
                                    onClick={handleSendMessage}
                                    className="w-full btn-primary mt-6"
                                >
                                    Send Message
                                </button>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
}
