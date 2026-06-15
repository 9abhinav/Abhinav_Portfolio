import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';

export function Experience() {
  const experiences = [
    {
      company: 'TEACHNOOK',
      role: 'Software Developer Intern (AI/ML)',
      duration: 'Jun 2024 - Aug 2024 (3 months)',
      location: 'Remote',
      type: 'Internship',
      tech: ['Python', 'NLP', 'Scikit-learn', 'NLTK', 'Machine Learning', 'Data Science'],
      points: [
        'Developed a full-featured NLP-based chatbot system with integrated sentiment analysis capabilities (positive/negative/neutral classification).',
        'Implemented data preprocessing, text tokenization, stop-word removal, and vectorization pipelines to train robust Scikit-learn classifier models.',
        'Collaborated closely within a cross-functional agile team of peers to align chatbot operations with customer-focused solutions.',
        'Gained hands-on training and conceptual depth in core artificial intelligence architectures and machine learning optimization paradigms.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-violet-600 dark:text-violet-400 tracking-wide uppercase">
            Experience
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-4xl">
            My Professional Timeline
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Connector Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 transform -translate-x-1/2 hidden md:block" />

          {experiences.map((exp, idx) => (
            <div key={idx} className="relative flex flex-col md:flex-row items-stretch md:justify-between mb-12">
              
              {/* Timeline Center Bullet (Desktop Only) */}
              <div className="absolute left-1/2 top-6 w-5 h-5 rounded-full bg-violet-600 border-4 border-slate-50 dark:border-slate-900 transform -translate-x-1/2 z-20 hidden md:block glow-primary" />
              
              {/* Left Column (Empty on first index, or for alignment in multiple items) */}
              <div className="w-full md:w-[45%] md:pr-8 md:text-right flex flex-col md:justify-start items-start md:items-end mb-4 md:mb-0">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="space-y-2"
                >
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-600 dark:text-violet-400">
                    {exp.type}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{exp.company}</h3>
                  <div className="flex flex-col md:items-end text-slate-500 dark:text-slate-400 text-sm space-y-1">
                    <span className="flex items-center space-x-1.5 justify-start md:justify-end">
                      <FiCalendar className="w-4 h-4" />
                      <span>{exp.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1.5 justify-start md:justify-end">
                      <FiMapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Right Column (Card Content) */}
              <div className="w-full md:w-[45%] md:pl-8">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="p-6 rounded-2xl glass-card text-left space-y-4 hover:shadow-xl transition-all duration-300 relative overflow-hidden group border border-slate-200 dark:border-slate-800/80"
                >
                  {/* Glowing header line */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
                    <FiBriefcase className="text-violet-500 w-5 h-5 flex-shrink-0" />
                    <span>{exp.role}</span>
                  </h4>

                  <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400 list-disc list-inside">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed pl-1 marker:text-violet-500">
                        {pt}
                      </li>
                    ))}
                  </ul>

                  {/* Technology Badges */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {exp.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
