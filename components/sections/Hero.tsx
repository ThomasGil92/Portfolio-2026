"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MapPin, Sparkles } from "lucide-react";
import NextImage from "next/image";
import { personalInfo } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const socialLinks = [
  {
    name: "GitHub",
    url: personalInfo.social.github,
    icon: (
      <svg role='img' viewBox='0 0 24 24' fill='#181717' className='w-5 h-5'>
        <path d='M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: personalInfo.social.linkedin,
    icon: (
      <svg role='img' viewBox='0 0 24 24' fill='#0A66C2' className='w-5 h-5'>
        <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
      </svg>
    ),
  },
  {
    name: "Malt",
    url: personalInfo.social.malt,
    src: "/malt-svgrepo-com.svg",
    alt: "Malt",
  },
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className='min-h-screen flex items-center justify-center relative overflow-hidden'>
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-accent/30 via-background to-background' />

      <motion.div
        variants={containerVariants}
        initial='hidden'
        animate='visible'
        className='relative z-10 max-w-5xl mx-auto px-6 py-32'
      >
        <div className='flex flex-col lg:flex-row items-center gap-12 lg:gap-16'>
          <motion.div variants={itemVariants} className='shrink-0'>
            <div className='relative'>
              <div className='relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden ring-4 ring-ring/10 shadow-2xl'>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className='w-full h-full'
                >
                  <NextImage
                    src='/Gemini_Generated_Image_tb3zo5tb3zo5tb3z.png'
                    alt={personalInfo.name}
                    fill
                    className='object-cover'
                    priority
                    sizes='(max-width: 768px) 256px, 320px'
                  />
                </motion.div>
              </div>
              <motion.div
                className='absolute -inset-4 bg-linear-to-br from-ring/20 to-accent/20 rounded-full -z-10 blur-2xl'
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>

          <div className='flex-1 text-center lg:text-left'>
            <motion.div
              variants={itemVariants}
              className='mb-6 flex justify-center lg:justify-start'
            >
              <Badge variant='secondary' className='gap-2 px-4 py-2 text-sm'>
                <Sparkles size={14} className='text-ring' />
                {personalInfo.availability}
              </Badge>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.1]'
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className='mt-4 text-xl sm:text-2xl md:text-3xl text-muted-foreground font-medium'
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className='mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl lg:mx-0 mx-auto text-balance'
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className='mt-4 flex items-center justify-center lg:justify-start gap-2 text-sm text-muted-foreground'
            >
              <MapPin size={16} />
              <span>{personalInfo.location}</span>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className='mt-10 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4'
            >
              <Button asChild size='lg' className='min-w-[160px]'>
                <a href='#work'>See My Projects</a>
              </Button>
              <Button
                asChild
                variant='outline'
                size='lg'
                className='min-w-[160px]'
              >
                <a href='#contact'>Start a Conversation</a>
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className='mt-8 flex items-center justify-center lg:justify-start gap-4'
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='group relative flex items-center justify-center w-12 h-12 rounded-full bg-muted/50 hover:bg-muted transition-colors duration-200 cursor-pointer'
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{
                    duration: 0.2,
                  }}
                  aria-label={`Visit ${social.name} profile`}
                >
                  <motion.div
                    initial={{ opacity: 0.7 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {social.icon ? (
                      social.icon
                    ) : (
                      <NextImage
                        src={social.src}
                        alt={social.name}
                        width={24}
                        height={24}
                      />
                    )}
                  </motion.div>
                  <motion.span
                    className='absolute -bottom-8 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap'
                    initial={{ y: -5 }}
                    whileHover={{ y: 0 }}
                  >
                    {social.name}
                  </motion.span>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>

        <motion.div variants={itemVariants} className='mt-20 text-center'>
          <motion.a
            href='#work'
            className='inline-flex items-center justify-center w-12 h-12 rounded-full border border-border hover:bg-muted transition-colors duration-200 cursor-pointer'
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            aria-label='Scroll to work section'
          >
            <ArrowDown size={20} className='text-muted-foreground' />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
