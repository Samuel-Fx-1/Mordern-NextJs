import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { FadeInUp } from './SectionWrapper';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <FadeInUp className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="text-zinc-500">Where I've been and what I've learned along the way.</p>
          <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto mt-4" />
        </FadeInUp>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-blue-500/30 to-transparent" />

          <div className="space-y-12">
            {portfolioData.experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              const Icon = exp.type === 'education' ? GraduationCap : Briefcase;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-8 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0a0a0a] border-2 border-purple-500/50 flex items-center justify-center z-10 shadow-lg shadow-purple-500/10">
                    <Icon className="w-4 h-4 text-purple-400" />
                  </div>

                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-purple-500/20 transition-all duration-300 group">
                      {/* Date Badge */}
                      <span className="inline-block px-2.5 py-1 text-[11px] font-medium rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-3">
                        {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                      </span>

                      <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-zinc-400 mb-1">{exp.company}</p>
                      <p className="text-xs text-zinc-600 mb-3">{exp.location}</p>

                      <ul className={`space-y-1.5 ${isLeft ? 'md:text-right' : ''}`}>
                        {exp.description.map((bullet, j) => (
                          <li key={j} className="text-sm text-zinc-500 leading-relaxed flex items-start gap-2">
                            <span className={`mt-1.5 w-1 h-1 rounded-full bg-purple-500/60 flex-shrink-0 ${isLeft ? 'md:order-1' : ''}`} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
