"use client";

import { Github, Linkedin, Mail, Wheat } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { Separator } from "@/components/ui/separator";

const socialLinks = [
  { icon: Github, href: personalInfo.social.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
  { icon: Wheat, href: personalInfo.social.malt, label: "Malt" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='border-t border-border bg-card'>
      <div className='max-w-6xl mx-auto px-6 py-12'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
          <div className='text-center md:text-left'>
            <p className='text-lg font-semibold'>{personalInfo.name}</p>
            <p className='text-sm text-muted-foreground mt-1'>
              {personalInfo.title}
            </p>
          </div>

          <div className='flex items-center gap-4'>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target='_blank'
                rel='noopener noreferrer'
                className='p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200 cursor-pointer'
                aria-label={link.label}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <Separator className='my-8' />

        <div className='flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground'>
          <p>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p>Built with Next.js, Tailwind CSS & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
