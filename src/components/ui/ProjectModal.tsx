"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";
import { Project } from "@/lib/types";
import Image from "next/image";

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

/**
 * Full-screen modal for project case study details.
 * Includes animated entrance/exit, backdrop blur, and keyboard dismissal.
 */
export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        },
        [onClose]
    );

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleKeyDown);
        }
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, handleKeyDown]);

    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {/* Backdrop */}
                    <motion.div
                        className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        aria-hidden="true"
                    />

                    {/* Modal Content */}
                    <motion.div
                        className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[var(--color-card)] shadow-2xl"
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`Project: ${project.title}`}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="focus-ring absolute right-4 top-4 z-20 rounded-full bg-charcoal/50 p-2 text-white backdrop-blur-sm transition-colors hover:bg-charcoal/70"
                            aria-label="Close modal"
                        >
                            <X size={20} />
                        </button>

                        {/* Project Image */}
                        <div className="relative h-64 w-full overflow-hidden rounded-t-2xl sm:h-80">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 768px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                            <div className="absolute bottom-6 left-6">
                                <span className="rounded-full bg-bronze/90 px-3 py-1 text-sm font-medium text-charcoal">
                                    {project.year}
                                </span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 sm:p-8">
                            <h3 className="text-2xl font-bold sm:text-3xl">{project.title}</h3>

                            {/* Tags */}
                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm text-[var(--color-text-secondary)]"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Description */}
                            <p className="mt-6 leading-relaxed text-[var(--color-text-secondary)]">
                                {project.longDescription}
                            </p>

                            {/* Features */}
                            <div className="mt-8">
                                <h4 className="text-lg font-semibold">Key Features</h4>
                                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                                    {project.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-2 text-[var(--color-text-secondary)]"
                                        >
                                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-bronze" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Action Buttons */}
                            <div className="mt-8 flex flex-wrap gap-4">
                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary"
                                    >
                                        <ExternalLink size={18} />
                                        View Live
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-outline"
                                    >
                                        <Github size={18} />
                                        Source Code
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
