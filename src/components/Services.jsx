import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader.jsx';
import { services } from '../data/portfolio.js';
import { cardSlideUp, sectionFade, staggerContainer } from '../utils/animations.js';

function Services() {
  return (
    <motion.section
      id="services"
      className="section-padding bg-[#1b1b1b]"
      variants={sectionFade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="Services"
          title="Services."
          description="Focused product execution from interface systems to API-connected dashboards."
        />
        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map(({ title, description, icon: Icon }, index) => (
            <motion.div
              key={title}
              className="glass-panel flex flex-col items-start p-8 text-left transition hover:border-[#00d9fa]/25"
              variants={cardSlideUp}
              whileHover={{ y: -4 }}
            >
              <Icon className="mb-8 text-[#00d9fa]" size={42} />
              <h3 className="font-display mb-4 text-3xl font-bold tracking-[-0.04em] text-[#e2e2e2]">
                {title}
              </h3>
              <p className="leading-7 text-[#bac9cd]/80">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Services;
