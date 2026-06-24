import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { FadeInUp } from './SectionWrapper';

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <FadeInUp className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto" />
        </FadeInUp>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Photo / Illustration */}
          <FadeInUp className="flex justify-center" delay={0.2}>
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/[0.08] flex items-center justify-center overflow-hidden backdrop-blur-sm">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">
                      {portfolioData.personal.firstName[0]}{portfolioData.personal.lastName[0]}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-sm font-mono">{portfolioData.personal.location}</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-500/10 rounded-xl blur-xl" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-500/10 rounded-xl blur-xl" />
            </div>
          </FadeInUp>

          {/* Bio */}
          <div className="space-y-6">
            <FadeInUp delay={0.3}>
              {portfolioData.personal.bio.map((paragraph, i) => (
                <p key={i} className="text-zinc-400 leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}
            </FadeInUp>

            {/* Stats */}
            <FadeInUp delay={0.4}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                {portfolioData.stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] text-center hover:bg-white/[0.05] hover:border-purple-500/20 transition-all duration-300 group"
                  >
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                      {stat.value}
                    </div>
                    <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </FadeInUp>
          </div>
        </div>
      </div>
    </section>
  );
}
