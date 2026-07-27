import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader.jsx';
import { timeline } from '../data/portfolio.js';
import { sectionFade } from '../utils/animations.js';

function Timeline() {
  return (
    <motion.section
      id="timeline"
      className="section-padding bg-[#0e0e0e]"
      variants={sectionFade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="Experience & Education"
          title="Path and practice."
          description="A practical progression through frontend foundations, full-stack awareness, and product-quality React development."
        />
        <div className="relative border-t border-white/5">
          <div>
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                className="grid gap-4 border-b border-white/5 py-8 md:grid-cols-[0.25fr_1fr]"
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ x: 4 }}
              >
                <div className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#00d9fa]">
                  {item.period}
                </div>
                <div>
                  <h3 className="font-display text-3xl font-bold tracking-[-0.04em] text-[#e2e2e2]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-3xl leading-7 text-[#bac9cd]/80">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default Timeline;
