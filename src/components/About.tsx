import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiCode, FiGrid } from 'react-icons/fi';

export function About() {
  const stats = [
    { label: 'CGPA', value: '9.01 / 10', sub: 'K L University', icon: FiBookOpen, color: 'text-violet-500 bg-violet-500/10' },
    { label: 'Certifications', value: '5+', sub: 'AWS, Salesforce, MongoDB', icon: FiAward, color: 'text-cyan-500 bg-cyan-500/10' },
    { label: 'Projects Built', value: '5+ Major', sub: 'React, FastAPI, Spring Boot, ML', icon: FiGrid, color: 'text-fuchsia-500 bg-fuchsia-500/10' },
    { label: 'LeetCode Problems', value: '300+', sub: 'Data Structures & Algos', icon: FiCode, color: 'text-emerald-500 bg-emerald-500/10' }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const }
    }
  };

  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-violet-600 dark:text-violet-400 tracking-wide uppercase">
            About Me
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-4xl">
            My Journey & Background
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          
          {/* Summary Text Column */}
          <motion.div variants={itemVariants} className="lg:col-span-6 space-y-6 text-left">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
              Passionate Computer Science Undergraduate
            </h3>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I am currently pursuing my Bachelor of Technology in Computer Science and Engineering at K L University, Vijayawada. With a current CGPA of 9.01, I focus heavily on computer science fundamentals such as Data Structures, Algorithms, Databases, Operating Systems, and System Design.
            </p>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              My hands-on experience includes software engineering internships and building applications in cloud architecture and full-stack development. I have successfully delivered secure payment integrations using React and Spring Boot, designed recipe recommendation engines, and built natural language processing models for sentiment classification.
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I have a strong desire to design high-performance, robust systems that solve real-world problems. I enjoy working in collaborative, agile teams, and I am certified by Oracle Cloud, MongoDB, and Salesforce.
            </p>

            {/* Sub education card */}
            <div className="p-4 rounded-xl glass border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Current Focus</span>
              <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                Deepening knowledge in Cloud Computing, Microservices Orchestration, System Design Patterns, and Machine Learning optimizations.
              </span>
            </div>
          </motion.div>

          {/* Stats Grid Column */}
          <motion.div variants={itemVariants} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="p-6 rounded-2xl glass-card text-left space-y-4 relative overflow-hidden group"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className={`p-3 rounded-xl inline-block ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                
                <div>
                  <h4 className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">{stat.value}</h4>
                  <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 mt-1">{stat.label}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{stat.sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
