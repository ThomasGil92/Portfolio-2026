"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, personalInfo } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: "easeOut" }}
      className={cn(
        "fixed top-4 left-4 right-4 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-lg shadow-lg border border-border"
          : "bg-transparent",
      )}
      style={{ borderRadius: "1rem" }}
    >
      <nav className='max-w-6xl mx-auto px-6 py-4 flex items-center justify-between'>
        <a
          href='#'
          className='text-4xl font-semibold tracking-tight hover:opacity-80 transition-opacity'
        >
          {personalInfo.name.split(" ")[0]}
          <span className='text-muted-foreground'>.</span>
          {personalInfo.name.split(" ")[1]}
        </a>

        <ul className='hidden md:flex items-center gap-8'>
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className='text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group'
              >
                {item.label}
                <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-ring group-hover:w-full transition-all duration-300' />
              </a>
            </li>
          ))}
        </ul>

        <div className='hidden md:flex items-center gap-2'>
          <ThemeToggle />
          <Button asChild size='sm'>
            <a href='#contact'>Get in touch</a>
          </Button>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className='md:hidden p-2 hover:bg-muted rounded-lg transition-colors duration-200 cursor-pointer'
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className='md:hidden border-t border-border overflow-hidden'
          >
            <ul className='px-6 py-4 space-y-4'>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className='block text-lg font-medium text-muted-foreground hover:text-foreground transition-colors'
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className='pt-2'>
                <Button asChild className='w-full'>
                  <a href='#contact' onClick={() => setIsMobileMenuOpen(false)}>
                    Get in touch
                  </a>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
