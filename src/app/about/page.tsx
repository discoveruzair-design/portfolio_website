'use client';

import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { personalInfo } from '@/lib/data';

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

const certifications = [
  {
    title: 'Advanced CIT Course',
    issuer: 'Computer Collegiate',
    credentialId: '-',
  },
  {
    title: 'Performer of the Month',
    issuer: 'TekRevol',
    credentialId: 'June 2024',
  },
  {
    title: 'Performer of the Month',
    issuer: 'TekRevol',
    credentialId: 'September 2024',
  },
];

const education = [
  {
    degree: 'Bachelor’s in Media Sciences (Advertisement)',
    institution: 'Iqra University (EDC), Karachi',
    period: 'May 2018 - Dec 2022',
    grade: 'CGPA: 3.2',
  },
  {
    degree: 'Matriculation (Computer Science)',
    institution: 'White House Grammar School, Karachi',
    period: '',
    grade: 'Computer Science',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20 pb-16">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          <motion.div
            variants={fadeUpVariants}
            className="mb-4"
          >
            <span className="text-sm text-foreground-muted uppercase tracking-widest font-medium">
              About
            </span>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-12 md:gap-16 mb-16">
            <div className="flex-1">
              <motion.h1
                variants={fadeUpVariants}
                className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6"
              >
                {personalInfo.name}
              </motion.h1>

              <motion.div variants={fadeUpVariants} className="space-y-6 mb-8">
                <p className="text-xl text-foreground-muted leading-relaxed font-light">
                  {personalInfo.bio}
                </p>
              </motion.div>

              <motion.div variants={fadeUpVariants} className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground-muted mb-6">
                <span>{personalInfo.location}</span>
                <span>{personalInfo.phone}</span>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-accent transition-colors">
                  {personalInfo.email}
                </a>
              </motion.div>
            </div>

            <motion.div
              variants={fadeUpVariants}
              className="relative w-full md:w-80 lg:w-96 h-80 md:h-96 bg-surface-subtle rounded-xl overflow-hidden flex-shrink-0"
            >
              <Image
                src="/Uzair_Profile.jpeg"
                alt={personalInfo.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ position: 'absolute', height: '100%', width: '100%', inset: '0px', color: 'transparent', transform: 'scale(1.8)', objectPosition: '-10px -100px' }}
              />
            </motion.div>
          </div>

          <motion.div variants={fadeUpVariants} className="mb-16">
            <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-6">
              How I Work
            </h2>
            <div className="space-y-6">
              <p className="text-foreground-muted leading-relaxed">
                {personalInfo.philosophy}
              </p>
              <p className="text-foreground-muted leading-relaxed">
                I start by understanding the problem, then translate requirements into clear user flows and practical UI decisions.
                Each design choice is grounded in user needs and product goals, with a strong focus on speed, consistency, and implementation quality.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="mb-16">
            <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-6">
              Expertise
            </h2>
            <div className="flex flex-wrap gap-2">
              {personalInfo.skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.03 }}
                  className="px-3 py-1.5 text-sm bg-surface-subtle rounded text-foreground-muted"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="mb-16">
            <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-6">
              Education
            </h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-border-subtle pl-6 py-1">
                  <h3 className="text-lg font-medium text-foreground">{edu.degree}</h3>
                  <p className="text-foreground-muted">{edu.institution}</p>
                  <div className="flex gap-4 mt-1 text-sm text-foreground-subtle">
                    <span>{edu.period}</span>
                    <span>•</span>
                    <span>{edu.grade}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="mb-16">
            <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-6">
              Certifications
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="p-5 bg-surface-subtle rounded-lg hover:bg-surface-hover transition-colors"
                >
                  <h3 className="text-foreground font-medium mb-1">{cert.title}</h3>
                  <p className="text-sm text-foreground-muted">{cert.issuer}</p>
                  <p className="text-xs text-foreground-subtle mt-1">ID: {cert.credentialId}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </Container>
    </div>
  );
}
