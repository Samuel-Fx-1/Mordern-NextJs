import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { FadeInUp } from './SectionWrapper';

const categoryLabels: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Databases',
  cloud: 'Cloud & DevOps',
  tools: 'Tools',
};

export default function Skills() {
  const categories = [...new Set(portfolioData.skills.map((s) => s.category))];

  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <FadeInUp className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Tech <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Stack</span>
          </h2>
          <p className="text-zinc-500 max-w-lg mx-auto">
            Technologies I work with on a daily basis to build amazing products.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto mt-4" />
        </FadeInUp>

        <div className="space-y-10">
          {categories.map((category, catIdx) => {
            const categorySkills = portfolioData.skills.filter((s) => s.category === category);
            return (
              <FadeInUp key={category} delay={catIdx * 0.1}>
                <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">
                  {categoryLabels[category] || category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {categorySkills.map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="group flex flex-col items-center gap-2 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-purple-500/30 transition-all duration-300 cursor-default"
                    >
                      <skill.icon className="w-6 h-6 text-zinc-400 group-hover:text-purple-400 transition-colors duration-300" />
                      <span className="text-xs font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors duration-300">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </FadeInUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
