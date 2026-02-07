"use client";

import { Briefcase, Code2, Wrench, CheckCircle2 } from "lucide-react";
import { experiences, skills } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MotionDiv, MotionList, MotionItem } from "@/components/ui/motion";

const skillCategories = [
  { title: "Frontend", icon: Code2, items: skills.frontend },
  { title: "Backend", icon: Wrench, items: skills.backend },
  { title: "Tools", icon: Briefcase, items: skills.tools },
  { title: "Practices", icon: CheckCircle2, items: skills.practices },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <MotionDiv animation="fadeInUp" className="mb-16">
          <p className="text-sm font-medium text-ring uppercase tracking-wider mb-3">
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            From idea to production in record time
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
            5+ years shipping web apps for startups and scale-ups. I combine clean architecture 
            with AI-powered workflows to deliver faster without cutting corners. Your codebase 
            stays maintainable as your team grows.
          </p>
        </MotionDiv>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <MotionDiv animation="fadeInUp" delay={0.1}>
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Briefcase size={20} className="text-ring" />
                Experience
              </h3>
            </MotionDiv>

            <MotionList className="space-y-6">
              {experiences.map((exp, index) => (
                <MotionItem key={exp.id}>
                  <ExperienceCard experience={exp} isLast={index === experiences.length - 1} />
                </MotionItem>
              ))}
            </MotionList>
          </div>

          <div>
            <MotionDiv animation="fadeInUp" delay={0.2}>
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Code2 size={20} className="text-ring" />
                Skills & Technologies
              </h3>
            </MotionDiv>

            <MotionList className="grid sm:grid-cols-2 gap-4">
              {skillCategories.map((category) => (
                <MotionItem key={category.title}>
                  <Card className="h-full transition-colors duration-200 hover:border-ring/50">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <category.icon size={18} className="text-ring" />
                        <h4 className="font-medium">{category.title}</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.items.map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </MotionItem>
              ))}
            </MotionList>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ExperienceCardProps {
  experience: (typeof experiences)[0];
  isLast: boolean;
}

function ExperienceCard({ experience, isLast }: ExperienceCardProps) {
  return (
    <div className="relative pl-6 pb-6">
      <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-ring" />
      {!isLast && (
        <div className="absolute left-[3px] top-4 w-0.5 h-full bg-border" />
      )}
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
        <h4 className="font-semibold">{experience.role}</h4>
        <span className="text-sm text-muted-foreground">{experience.period}</span>
      </div>
      
      <p className="text-ring font-medium text-sm mb-2">{experience.company}</p>
      <p className="text-muted-foreground text-sm mb-3">{experience.description}</p>
      
      <div className="flex flex-wrap gap-1.5">
        {experience.technologies.map((tech) => (
          <Badge key={tech} variant="outline" className="text-xs">
            {tech}
          </Badge>
        ))}
      </div>
    </div>
  );
}
