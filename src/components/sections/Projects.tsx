"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { projects } from "@/lib/data";
import { Project } from "@/lib/types";

export function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <section id="projects" className="py-24 sm:py-32" aria-label="Projects">
            <div className="section-container">
                <SectionHeading
                    title="Featured Work"
                    subtitle="A selection of my recent full-stack implementations"
                />

                <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <AnimatedSection key={project.id} delay={0.1 * index}>
                            <div
                                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] transition-all duration-300 hover:-translate-y-2 hover:border-bronze/30 hover:shadow-xl hover:shadow-bronze/10"
                                onClick={() => setSelectedProject(project)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        setSelectedProject(project);
                                    }
                                }}
                                aria-label={`View details for ${project.title}`}
                            >
                                {/* Image Container */}
                                <div className="relative aspect-video w-full overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-charcoal/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                    {/* Fixed links that appear on hover */}
                                    <div className="absolute bottom-4 right-4 flex gap-2 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        {project.liveUrl && (
                                            <button
                                                className="rounded-full bg-white/90 p-2 text-charcoal backdrop-blur-sm transition-colors hover:bg-bronze hover:text-white"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    window.open(project.liveUrl, "_blank");
                                                }}
                                                aria-label="View live site"
                                            >
                                                <ExternalLink size={18} />
                                            </button>
                                        )}
                                        {project.githubUrl && (
                                            <button
                                                className="rounded-full bg-white/90 p-2 text-charcoal backdrop-blur-sm transition-colors hover:bg-bronze hover:text-white"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    window.open(project.githubUrl, "_blank");
                                                }}
                                                aria-label="View source code"
                                            >
                                                <Github size={18} />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="flex flex-1 flex-col justify-between p-6">
                                    <div>
                                        <h3 className="text-xl font-bold group-hover:text-bronze transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="mt-3 text-sm text-[var(--color-text-secondary)] line-clamp-2">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* Tags */}
                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {project.tags.slice(0, 3).map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded bg-[var(--color-bg-secondary)] px-2 py-1 text-xs font-medium text-[var(--color-text-secondary)]"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                        {project.tags.length > 3 && (
                                            <span className="rounded bg-[var(--color-bg-secondary)] px-2 py-1 text-xs font-medium text-[var(--color-text-secondary)]">
                                                +{project.tags.length - 3}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}
