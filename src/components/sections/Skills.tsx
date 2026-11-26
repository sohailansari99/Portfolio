import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="py-24 border-b border-line">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="mono text-accent">02 /</span>
          <h2 className="text-3xl font-display">Technical Skills</h2>
        </div>

        <div className="flex flex-col border-t border-line">
          {portfolioData.skills.map((skillGroup, index) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              key={skillGroup.category}
              className="grid md:grid-cols-12 py-6 border-b border-line hover:bg-surface/50 transition-colors px-4 -mx-4 rounded-sm"
            >
              <div className="md:col-span-4 mb-2 md:mb-0">
                <span className="mono text-muted">{skillGroup.category}</span>
              </div>
              <div className="md:col-span-8 flex flex-wrap gap-x-6 gap-y-2">
                {skillGroup.skills.map((skill) => (
                  <span key={skill} className="font-sans text-base">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
