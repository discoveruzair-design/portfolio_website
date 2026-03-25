'use client';

import { motion, Variants } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern';
import { cn } from "@/lib/utils";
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const firstName = personalInfo.name.split(' ').slice(0, 2).join(' ');
const lastName = personalInfo.name.split(' ').slice(2).join(' ');

export function Hero() {
  const scrollToWork = () => {
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.15}
        duration={3}
        className={cn(
          "radial-gradient-mask",
          "inset-x-0 inset-y-[-30%] h-[200%]",
        )}
      />
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={fadeUpVariants} className="mb-6">
            <span className="text-sm text-foreground-muted font-medium">
              {personalInfo.role}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUpVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-12xl font-semibold text-foreground mb-8 leading-[1.1]"
          >
            <span className="block">{firstName}</span>
            <span className="block">{lastName}</span>
          </motion.h1>

          <motion.p
            variants={fadeUpVariants}
            className="text-base md:text-lg text-foreground-muted max-w-xl mb-10 font-light leading-relaxed"
          >
            {personalInfo.subtitle}
          </motion.p>

          <motion.div
            variants={fadeUpVariants}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg" onClick={scrollToWork}>
              View Work
            </Button>
            <Button size="lg" variant="secondary" onClick={() => window.open('/Uzair_Sultan_CV.pdf', '_blank')}>
              Download Resume
            </Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
