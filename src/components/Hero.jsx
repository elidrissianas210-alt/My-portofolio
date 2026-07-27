import { motion } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { profile } from '../data/portfolio.js';
import { fadeInUp, staggerContainer } from '../utils/animations.js';

function Hero() {
  return (
    <section id="home" className="hero-gradient relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-[5vw] pb-16 pt-12 text-center md:pb-20 md:pt-16">
      <div className="container-wide w-full">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            className="mb-6 block font-mono-label text-xs uppercase tracking-[0.3em] text-[#00d9fa]"
            variants={fadeInUp}
          >
            Full Stack Developer
          </motion.p>
          <motion.h1
            className="hero-stroke-title font-display mx-auto max-w-6xl text-balance text-[clamp(4rem,12vw,7.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.06em]"
            data-text="EL IDRISSI ANAS"
            variants={fadeInUp}
          >
            EL IDRISSI ANAS
          </motion.h1>
          <motion.p
            className="mx-auto mt-8 max-w-2xl text-xl leading-8 text-[#bac9cd]"
            variants={fadeInUp}
          >
            I develop responsive frontend experiences, scalable backend systems,
            and API-driven applications using React, Laravel, and MySQL. My
            focus is creating reliable digital products that combine
            performance, usability, and clean architecture.
          </motion.p>

          <motion.div
            className="mt-12 flex flex-col justify-center gap-5 sm:flex-row"
            variants={fadeInUp}
          >
            <motion.a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 bg-[#b7f0ff] px-10 py-5 font-mono-label text-xs font-bold uppercase tracking-[0.18em] text-[#00363f] transition hover:bg-[#00d9fa]"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              View Projects <FiArrowUpRight />
            </motion.a>
            <motion.a
              href="#contact"
              className="inline-flex items-center justify-center border border-white/10 px-10 py-5 font-mono-label text-xs font-bold uppercase tracking-[0.18em] text-[#e2e2e2] transition hover:border-[#00d9fa]"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
      <motion.a
        href="#about"
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-4 font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#e2e2e2]/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        Scroll
        <span className="flex h-20 w-px items-start justify-center bg-gradient-to-b from-[#00d9fa] to-transparent pt-1 text-[#00d9fa]">
          <FiArrowDown />
        </span>
      </motion.a>
    </section>
  );
}

export default Hero;
