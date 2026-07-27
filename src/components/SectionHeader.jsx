import { motion } from 'framer-motion';

function SectionHeader({ eyebrow, title, description }) {
  return (
    <motion.div
      className="mb-16 flex flex-col gap-5 md:mb-24 md:flex-row md:items-end md:justify-between"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <div className="max-w-3xl">
        <p className="mb-4 font-mono-label text-xs uppercase tracking-[0.34em] text-[#00d9fa]">
          {eyebrow}
        </p>
        <h2 className="font-display text-balance text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-[#e2e2e2] sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm text-left text-base leading-7 text-[#bac9cd] md:text-right">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

export default SectionHeader;
