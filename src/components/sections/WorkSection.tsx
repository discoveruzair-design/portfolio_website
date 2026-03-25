'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { projects } from '@/lib/data';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const projectNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      variants={itemVariants}
      className="group"
    >
      <Link href={`/work/${project.slug}`}>
        <div className="relative overflow-hidden rounded-lg bg-surface-subtle aspect-[16/10] mb-5">
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full"
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-background/80 backdrop-blur-sm rounded text-xs font-medium text-foreground-muted">
            {projectNumber}
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-xs text-foreground-subtle uppercase tracking-wider">
            {project.category}
          </p>
          <h3 className="text-xl md:text-2xl font-semibold text-foreground group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-foreground-muted leading-relaxed">
            {project.description}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20"
        >
          <h2 className="text-2xl text-foreground-muted uppercase tracking-widest font-medium">
            Portfolio
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-2 gap-x-12 gap-y-16"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
