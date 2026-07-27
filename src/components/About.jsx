import { motion } from 'framer-motion';
import { profile } from '../data/portfolio.js';
import { sectionFade } from '../utils/animations.js';

function About() {
  const stats = [
    ['03+', 'Featured Projects'],
    ['09+', 'Core Technologies'],
  ];

  return (
    <motion.section
      id="about"
      className="section-padding"
      variants={sectionFade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container-wide">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-display max-w-4xl text-balance text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-[#e2e2e2] sm:text-5xl lg:text-6xl">
              Architecting digital <span className="font-light italic">experiences</span>.
            </h2>
            <p className="mt-8 max-w-3xl text-xl leading-8 text-[#bac9cd]">
              I am Anas Elidrissi, a React-focused frontend developer passionate
              about building modern web experiences using React.js, Laravel,
              MySQL, Tailwind CSS, and REST APIs.
            </p>
            <p className="mt-6 max-w-2xl leading-7 text-[#bac9cd]/80">
              My approach combines structural integrity with aggressive
              minimalist aesthetics. Every component should serve the product,
              and every pixel should have a reason to exist.
            </p>
            <div className="mt-10 flex flex-wrap gap-12">
              {stats.map(([value, label]) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  <div className="font-display text-5xl font-bold tracking-[-0.04em] text-[#00d9fa]">
                    {value}
                  </div>
                  <div className="mt-2 font-mono-label text-xs uppercase tracking-[0.16em] text-[#e2e2e2]/40">
                    {label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="relative md:col-span-5"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <div className="aspect-[4/5] overflow-hidden bg-[#1f1f1f]">
              <img
                src={profile.image}
                alt="Developer portrait"
                className="h-full w-full object-cover grayscale transition duration-700 hover:grayscale-0"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 border-b-2 border-r-2 border-[#00d9fa]" />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default About;
