import { motion } from 'framer-motion';
import { FiBookOpen, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';

export function Education() {
  const courses = [
    'Data Structures & Algorithms',
    'Operating Systems',
    'Computer Networks',
    'Databases (RDBMS & NoSQL)',
    'Artificial Intelligence',
    'Object-Oriented Programming (OOP)'
  ];

  return (
    <section id="education" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-violet-600 dark:text-violet-400 tracking-wide uppercase">
            Education
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-4xl">
            My Academic Background
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Education Cards */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="p-8 rounded-2xl glass-card text-left relative overflow-hidden group hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-850"
          >
            {/* Top accent border */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500" />
            
            {/* Header elements */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  Bachelor of Technology (B.Tech)
                </span>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                  K L University
                </h3>
                <h4 className="text-lg font-semibold text-violet-600 dark:text-violet-400">
                  Computer Science and Engineering
                </h4>
              </div>
              
              <div className="flex flex-col text-slate-500 dark:text-slate-400 text-sm space-y-1 md:text-right">
                <span className="flex items-center space-x-1.5 md:justify-end">
                  <FiCalendar className="w-4 h-4 text-violet-500" />
                  <span>Sep 2023 - 2027 (Expected)</span>
                </span>
                <span className="flex items-center space-x-1.5 md:justify-end">
                  <FiMapPin className="w-4 h-4 text-violet-500" />
                  <span>Vijayawada, Andhra Pradesh, India</span>
                </span>
              </div>
            </div>

            {/* GPA section */}
            <div className="mt-6 p-4 rounded-xl glass border border-slate-100 dark:border-slate-800/80 bg-slate-50/30 dark:bg-slate-900/30 inline-flex items-center space-x-2">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Current CGPA:
              </span>
              <span className="text-lg font-black text-slate-800 dark:text-slate-100">
                9.01 / 10
              </span>
            </div>

            {/* Coursework details */}
            <div className="mt-8 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
                <FiBookOpen className="text-violet-500 w-4 h-4" />
                <span>Relevant Coursework</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {courses.map((course, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 text-sm">
                    <FiCheckCircle className="text-violet-500 w-4 h-4 flex-shrink-0" />
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
