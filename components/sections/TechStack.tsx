"use client";

import { motion } from "framer-motion";
import { MotionDiv } from "@/components/ui/motion";

const technologies = [
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#000000" },
  { name: "Nest.js", color: "#E0234E" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "TailwindCSS", color: "#06B6D4" },
  { name: "Supabase", color: "#3ECF8E" },
  { name: "Firebase", color: "#FFCA28" },
  { name: "Vitest", color: "#6E9F18" },
  { name: "Docker", color: "#2496ED" },
  { name: "AWS", color: "#FF9900" },
];

export function TechStack() {
  return (
    <section className="py-24 md:py-32 border-y border-border bg-muted/20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <MotionDiv animation="fadeIn" className="text-center mb-8">
          <p className="text-sm text-muted-foreground">
            Battle-tested tools I use to ship fast
          </p>
        </MotionDiv>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-background to-transparent z-10" />

        <motion.div
          className="flex gap-12 items-center"
          animate={{ x: [0, -1000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {[...technologies, ...technologies, ...technologies].map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex items-center gap-3 shrink-0"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: tech.color }}
              />
              <span className="text-lg font-medium text-muted-foreground whitespace-nowrap">
                {tech.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
