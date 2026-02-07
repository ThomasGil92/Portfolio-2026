"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { projects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MotionDiv, MotionList, MotionItem, MotionHover } from "@/components/ui/motion";
import Image from "next/image";
import { useState } from "react";

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <MotionDiv animation="fadeInUp" className="mb-16">
          <p className="text-sm font-medium text-ring uppercase tracking-wider mb-3">
            Selected Work
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Real results, not just code
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Each project solved a real business problem. 90% time savings, 100% test coverage, 
            apps that scale. Here&apos;s what I built and the outcomes I delivered.
          </p>
        </MotionDiv>

        <MotionList className="space-y-16 md:space-y-24">
          {featuredProjects.map((project, index) => (
            <MotionItem key={project.id}>
              <ProjectCard project={project} index={index} />
            </MotionItem>
          ))}
        </MotionList>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const isEven = index % 2 === 0;
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <MotionHover scale={1.01}>
        <div
          className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center cursor-pointer`}
          onClick={() => setIsExpanded(true)}
        >
          <div className={`${isEven ? "md:order-1" : "md:order-2"}`}>
            <div className="aspect-video bg-muted rounded-2xl overflow-hidden relative group flex items-center justify-center">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-contain p-8"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-200 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ArrowUpRight size={48} className="text-background" />
                </motion.div>
              </div>
            </div>
          </div>

        <div className={`${isEven ? "md:order-2" : "md:order-1"}`}>
          <h3 className="text-2xl md:text-3xl font-bold mb-3">{project.title}</h3>
          <p className="text-muted-foreground text-lg mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="text-center p-3 bg-muted rounded-lg">
                <p className="text-xl md:text-2xl font-bold text-ring">
                  {metric.value}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              size="sm"
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(true);
              }}
              className="cursor-pointer"
            >
              <ChevronDown size={16} className="mr-2" />
              Read More
            </Button>
            {project.links.live && (
              <Button asChild size="sm">
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={16} className="mr-2" />
                  Live Demo
                </a>
              </Button>
            )}
            {project.links.github && (
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Github size={16} className="mr-2" />
                  Source
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </MotionHover>

    <ProjectModal
      project={project}
      isOpen={isExpanded}
      onClose={() => setIsExpanded(false)}
    />
    </>
  );
}

interface ProjectModalProps {
  project: (typeof projects)[0];
  isOpen: boolean;
  onClose: () => void;
}

function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-40 cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 pointer-events-none"
          >
            <div
              className="bg-background rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b z-10 px-6 py-4 flex items-center justify-between">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </Button>
              </div>

              <div className="p-6 space-y-6">
                <div className="aspect-video bg-muted rounded-xl overflow-hidden relative flex items-center justify-center">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-contain p-8"
                    sizes="(max-width: 1024px) 100vw, 896px"
                    priority
                  />
                </div>

                <div>
                  <h4 className="text-sm font-medium text-ring uppercase tracking-wider mb-2">
                    Overview
                  </h4>
                  <p className="text-muted-foreground text-lg">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-ring uppercase tracking-wider mb-2">
                    Details
                  </h4>
                  <p className="text-foreground leading-relaxed">
                    {project.longDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-ring uppercase tracking-wider mb-3">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-ring uppercase tracking-wider mb-3">
                    Key Metrics
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="text-center p-4 bg-muted rounded-lg"
                      >
                        <p className="text-2xl md:text-3xl font-bold text-ring">
                          {metric.value}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {(project.links.live || project.links.github) && (
                  <div className="flex gap-3 pt-4">
                    {project.links.live && (
                      <Button asChild size="lg">
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={18} className="mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    {project.links.github && (
                      <Button asChild variant="outline" size="lg">
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={18} className="mr-2" />
                          View Source
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
