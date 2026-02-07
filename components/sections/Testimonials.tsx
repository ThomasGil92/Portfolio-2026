"use client";

import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { MotionDiv, MotionList, MotionItem } from "@/components/ui/motion";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <MotionDiv animation="fadeInUp" className="text-center mb-16">
          <p className="text-sm font-medium text-ring uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Trusted by technical leaders
          </h2>
        </MotionDiv>

        <MotionList className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <MotionItem key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </MotionItem>
          ))}
        </MotionList>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  testimonial: (typeof testimonials)[0];
}

function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentLength = testimonial.content.length;
  const isLongContent = contentLength > 200;
  const truncatedContent = isLongContent
    ? testimonial.content.slice(0, 200) + "..."
    : testimonial.content;

  return (
    <Card className="h-full hover:border-ring/50 transition-colors duration-200 group">
      <CardContent className="p-6 flex flex-col h-full">
        <Quote size={24} className="text-ring/30 mb-4" />
        
        <div className="flex-1 mb-6">
          <motion.div
            initial={false}
            animate={{ height: "auto" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
              &ldquo;
              <AnimatePresence mode="wait">
                {isExpanded ? (
                  <motion.span
                    key="full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {testimonial.content}
                  </motion.span>
                ) : (
                  <motion.span
                    key="truncated"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {truncatedContent}
                  </motion.span>
                )}
              </AnimatePresence>
              &rdquo;
            </p>
          </motion.div>
          
          {isLongContent && (
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-3 text-sm font-medium text-ring hover:text-ring/80 transition-colors duration-200 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isExpanded ? "Show less" : "Read more"}
            </motion.button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <motion.div
            className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-ring/20 group-hover:ring-ring/40 transition-all duration-200"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={testimonial.avatar}
              alt={`${testimonial.name} avatar`}
              fill
              className="object-cover"
              sizes="48px"
            />
          </motion.div>
          <div>
            <p className="font-medium text-sm">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">
              {testimonial.role}, {testimonial.company}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
