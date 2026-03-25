'use client';

import { motion, Variants } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { experiences } from '@/lib/data';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ExperiencePage() {
  return (
    <div className="pt-20 pb-16">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUpVariants} className="mb-4">
            <span className="text-sm text-foreground-muted uppercase tracking-widest font-medium">
              Career Journey
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUpVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-4"
          >
            Experience
          </motion.h1>

          <motion.p
            variants={fadeUpVariants}
            className="text-xl text-foreground-muted max-w-2xl mb-16 font-light"
          >
            Career progression across UI/UX, product design leadership, and cross-functional delivery.
          </motion.p>

          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-border-subtle hidden md:block" />

            <div className="space-y-12">
              {experiences.map((experience) => (
                <motion.div
                  key={experience.id}
                  variants={fadeUpVariants}
                  className="relative pl-8 md:pl-12"
                >
                  <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent hidden md:block" />

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
                    <span className="text-sm text-foreground-muted font-medium">
                      {experience.startDate} – {experience.endDate}
                    </span>
                    <span className="hidden sm:inline text-foreground-subtle">•</span>
                    <span className="text-sm text-foreground-subtle">
                      {experience.location}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium text-foreground mb-1">
                    {experience.role}
                  </h3>

                  <p className="text-lg text-accent font-medium mb-3">
                    {experience.company}
                  </p>

                  <p className="text-foreground-muted mb-4 leading-relaxed">
                    {experience.description}
                  </p>

                  <ul className="space-y-2">
                    {experience.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-foreground-muted text-sm">
                        <span className="text-accent mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
