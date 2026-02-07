"use client";

import { usePinnedRepos } from "@/src/application/query/useGithubQuery";
import { Card } from "@/components/ui/card";
import { Loader2, ExternalLink, Star, Code2 } from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export function PinnedRepos() {
  const {
    data: repos,
    isPending,
    isError,
    error,
  } = usePinnedRepos("ThomasGil92");
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 24 },
    },
  };

  if (isPending) {
    return (
      <div className='flex justify-center items-center py-16'>
        <Loader2 className='animate-spin mr-2 h-6 w-6 text-primary' />
        <span className='text-muted-foreground'>
          Loading featured projects…
        </span>
      </div>
    );
  }
  if (isError) {
    return (
      <div className='text-center py-16'>
        <p className='text-red-500'>
          Failed to load projects: {error?.message}
        </p>
      </div>
    );
  }
  if (!repos || repos.length === 0) {
    return (
      <div className='text-center py-16'>
        <p className='text-muted-foreground'>No pinned projects found.</p>
      </div>
    );
  }

  return (
    <section className='py-24 md:py-32 px-6 max-w-6xl mx-auto'>
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className='text-center mb-12'
      >
        <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4'>
          <Code2 className='w-4 h-4' />
          Featured Work
        </div>
        <h2 className='text-4xl md:text-5xl font-bold mb-4'>
          Open Source Contributions
        </h2>
        <p className='text-lg text-muted-foreground max-w-2xl mx-auto'>
          Code you can read, fork, and learn from. These repos reflect how I write 
          production code: clean, tested, and documented.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'
      >
        {repos.map((repo) => (
          <motion.div key={repo.name} variants={itemVariants}>
            <Card className='group relative flex flex-col h-full p-6 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5 border-border hover:border-primary/50 cursor-pointer overflow-hidden'>
              <div className='absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />

              <div className='relative z-10'>
                <div className='flex items-start justify-between mb-3'>
                  <div className='flex items-center gap-3'>
                    <div className='relative'>
                      <Image
                        src={repo.owner.avatarUrl}
                        alt={repo.owner.login}
                        width={40}
                        height={40}
                        className='rounded-full border-2 border-border group-hover:border-primary/50 transition-colors'
                      />
                      <div className='absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background' />
                    </div>
                    <div>
                      <h3 className='font-semibold text-lg group-hover:text-primary transition-colors'>
                        {repo.name}
                      </h3>
                      <p className='text-xs text-muted-foreground'>
                        @{repo.owner.login}
                      </p>
                    </div>
                  </div>
                  <a
                    href={repo.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='p-2 rounded-lg hover:bg-primary/10 transition-colors cursor-pointer'
                    aria-label={`View ${repo.name} on GitHub`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className='w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors' />
                  </a>
                </div>

                <p className='text-muted-foreground mb-4 flex-1 line-clamp-2'>
                  {repo.description ||
                    "A showcase of modern development practices and clean code."}
                </p>

                <div className='flex items-center justify-between pt-4 border-t border-border'>
                  <div className='flex items-center gap-4 text-sm text-muted-foreground'>
                    {repo.primaryLanguage && (
                      <div className='flex items-center gap-1.5'>
                        <div className='w-3 h-3 rounded-full bg-blue-500' />
                        <span>{repo.primaryLanguage.name}</span>
                      </div>
                    )}
                    <div className='flex items-center gap-1'>
                      <Star className='w-4 h-4 fill-yellow-500 text-yellow-500' />
                      <span className='font-medium'>
                        {repo.stargazersCount}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        className='text-center mt-12'
      >
        <a
          href='https://github.com/ThomasGil92'
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors'
        >
          Explore My GitHub
          <ExternalLink className='w-4 h-4' />
        </a>
      </motion.div>
    </section>
  );
}
