import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import SectionHeader from './SectionHeader.jsx';
import { projects } from '../data/portfolio.js';
import { cardSlideUp, sectionFade } from '../utils/animations.js';

function Projects() {
  return (
    <motion.section
      id="projects"
      className="section-padding"
      variants={sectionFade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
    >
      <div className="container-wide">
        <SectionHeader
          eyebrow="Selected Works"
          title="Project gallery."
          description="A curated set of product interfaces, dashboards, and API-backed applications."
        />
        <div className="grid gap-16 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className={index % 2 === 1 ? 'group cursor-pointer md:mt-24' : 'group cursor-pointer'}
              variants={cardSlideUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -5 }}
            >
              <div className="mb-8 aspect-[16/10] overflow-hidden bg-[#1f1f1f]">
                {project.images ? (
                  <div className="grid h-full gap-2 p-2 sm:grid-cols-2">
                    {project.images.map((image, imageIndex) => (
                      <img
                        key={image}
                        src={image}
                        alt={`${project.title} dashboard screenshot ${imageIndex + 1}`}
                        className="h-full w-full object-cover object-left-top transition duration-700 group-hover:scale-105"
                      />
                    ))}
                  </div>
                ) : (
                  <img
                    src={project.image}
                    alt={`${project.title} project interface preview`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-display mb-2 text-4xl font-bold uppercase tracking-[-0.04em] text-[#e2e2e2]">
                    {project.title}
                  </h3>
                  <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#bac9cd]">
                    {project.tags.join(' / ')}
                  </p>
                </div>
                <project.icon className="mt-2 shrink-0 text-[#00d9fa] transition group-hover:-translate-y-2 group-hover:translate-x-2" size={28} />
              </div>
              <p className="mt-5 max-w-xl leading-7 text-[#bac9cd]/75">
                {project.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <motion.a
                  href={project.github}
                  className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#e2e2e2] transition hover:text-[#00d9fa]"
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  <FaGithub className="mr-2 inline" /> GitHub
                </motion.a>
                <motion.a
                  href={project.demo}
                  className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#e2e2e2] transition hover:text-[#00d9fa]"
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                >
                  <FiExternalLink className="mr-2 inline" /> Live Demo
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default Projects;
