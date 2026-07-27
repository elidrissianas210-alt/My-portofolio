import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader.jsx';
import { stackGroups } from '../data/portfolio.js';
import { cardSlideUp, sectionFade, staggerContainer } from '../utils/animations.js';

function Skills() {
  return (
    <motion.section
      id="stack"
      className="section-padding bg-[#0e0e0e]"
      variants={sectionFade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="Technical Arsenal"
          title="Mastered Stack."
          description="Continually evolving with the latest ecosystem technologies while staying focused on practical delivery."
        />
        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {stackGroups.map(({ title, icon: Icon, items }, index) => (
            <motion.div
              key={title}
              className="group border border-white/5 p-8 transition hover:border-[#00d9fa]/30"
              variants={cardSlideUp}
              whileHover={{ y: -4 }}
            >
              <Icon className="mb-7 text-[#00d9fa]" size={40} />
              <h3 className="font-display mb-7 text-3xl font-bold tracking-[-0.04em] text-[#e2e2e2]">
                {title}
              </h3>
              <ul className="space-y-4 font-mono-label text-xs uppercase tracking-[0.08em] text-[#bac9cd]">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00d9fa]" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Skills;
