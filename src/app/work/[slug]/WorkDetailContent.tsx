'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Project } from '@/lib/data';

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

interface WorkDetailContentProps {
  project: Project;
  nextProject: Project;
}

export function WorkDetailContent({ project, nextProject }: WorkDetailContentProps) {
  return (
    <article className="pt-20 pb-16">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={fadeUpVariants} className="mb-8">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
          </motion.div>

          <motion.span
            variants={fadeUpVariants}
            className="block text-sm text-foreground-subtle uppercase tracking-widest mb-4"
          >
            {project.category}
          </motion.span>

          <motion.h1
            variants={fadeUpVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-6"
          >
            {project.title}
          </motion.h1>

          <motion.p
            variants={fadeUpVariants}
            className="text-xl text-foreground-muted mb-12 leading-relaxed"
          >
            {project.description}
          </motion.p>

          {project.link && (
            <motion.div variants={fadeUpVariants} className="mb-12">
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-3 bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 px-8 py-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 text-lg font-semibold"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <span>View on Behance</span>
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-background/10 group-hover/btn:bg-background/20 transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </motion.a>
            </motion.div>
          )}

          <motion.div
            variants={fadeUpVariants}
            className="grid lg:grid-cols-2 gap-12 mb-12 pb-8 border-b border-border-subtle"
          >
            <div className="relative aspect-square lg:aspect-auto rounded-lg overflow-hidden bg-surface-subtle order-2 lg:order-1">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="order-1 lg:order-2 flex flex-col justify-center">
              <div className="flex flex-wrap gap-8">
                <div>
                  <p className="text-xs text-foreground-subtle uppercase tracking-wider mb-1">Role</p>
                  <p className="text-foreground font-medium">{project.role}</p>
                </div>
                <div>
                  <p className="text-xs text-foreground-subtle uppercase tracking-wider mb-1">Timeline</p>
                  <p className="text-foreground font-medium">{project.timeline}</p>
                </div>
                <div>
                  <p className="text-xs text-foreground-subtle uppercase tracking-wider mb-1">Tools</p>
                  <p className="text-foreground">{project.tools.join(', ')}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="mb-12">
            <h2 className="text-2xl font-medium text-foreground mb-5">The Challenge</h2>
            <p className="text-foreground-muted leading-relaxed text-lg">
              {project.problem}
            </p>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="mb-12">
            <h2 className="text-2xl font-medium text-foreground mb-5">Approach</h2>
            <p className="text-foreground-muted leading-relaxed text-lg">
              {project.process}
            </p>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="mb-12">
            <h2 className="text-2xl font-medium text-foreground mb-5">Outcome</h2>
            <p className="text-foreground-muted leading-relaxed text-lg">
              {project.solution}
            </p>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="mb-14">
            <h2 className="text-2xl font-medium text-foreground mb-5">Key Learnings</h2>
            <ul className="space-y-3">
              {project.learnings.map((learning, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground-muted">
                  <span className="w-1.5 h-1.5 mt-2 rounded-full bg-accent flex-shrink-0" />
                  <span className="leading-relaxed">{learning}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeUpVariants}
            className="pt-10 border-t border-border-subtle"
          >
            <p className="text-xs text-foreground-subtle uppercase tracking-wider mb-4">Next Project</p>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group block"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl md:text-3xl font-medium text-foreground group-hover:text-accent transition-colors">
                  {nextProject.title}
                </h3>
                <ArrowUpRight className="w-6 h-6 text-foreground-subtle group-hover:text-accent transition-colors" />
              </div>
              <p className="text-foreground-muted mt-2">{nextProject.category}</p>
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </article>
  );
}
