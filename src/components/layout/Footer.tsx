'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { personalInfo } from '@/lib/data';

const socialLinks = [
  { label: 'LinkedIn', href: personalInfo.social.linkedin },
  ...(personalInfo.social.behance ? [{ label: 'Behance', href: personalInfo.social.behance }] : []),
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle py-16 md:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <h2 className="text-sm text-foreground-muted uppercase tracking-widest font-medium mb-6">
            Let&apos;s Talk
          </h2>
          <p className="text-foreground-muted mb-6 max-w-md">
            Open to conversations about design, AI, and the intersection of design and code.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-xl font-medium text-foreground hover:text-accent transition-colors"
          >
            Get in touch
          </a>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pt-8 border-t border-border-subtle">
          <div className="flex flex-col gap-4">
            <Link 
              href="/" 
              className="text-lg font-medium text-foreground"
            >
              {personalInfo.name}
            </Link>
            <p className="text-sm text-foreground-subtle">
              {personalInfo.role}
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            <div className="flex items-center gap-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
                  className="text-sm text-foreground-muted hover:text-foreground transition-colors"
                >
                  {social.label}
                </motion.a>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm text-foreground-subtle"
            >
              © {currentYear} {personalInfo.name}. All rights reserved.
            </motion.p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
