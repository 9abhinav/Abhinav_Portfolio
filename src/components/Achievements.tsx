import { motion } from 'framer-motion';
import { FiUsers, FiHeart } from 'react-icons/fi';
import { FaTrophy } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export function Achievements() {
  const achievements = [
    {
      title: 'VISA Hackathon Runner-Up',
      desc: 'Achieved runner-up standing in a competitive collegiate hackathon sponsored by VISA. Ideated and built prototype solutions addressing high-volume transaction reliability.',
      date: '2025',
      icon: FaTrophy,
      color: 'text-yellow-500 bg-yellow-500/10'
    },
    {
      title: '300+ LeetCode Problems Solved',
      desc: 'Consistently practiced algorithm efficiency and data structures on LeetCode. Strong fluency in solving arrays, dynamic programming, linked lists, and tree structures.',
      date: 'Ongoing',
      icon: SiLeetcode,
      color: 'text-orange-500 bg-orange-500/10'
    },
    {
      title: 'College Program Coordinator',
      desc: 'Led a student management team to execute technical symposiums. Faciliated communications, resolved scheduling blockers, and handled stakeholder updates.',
      date: 'Aug 2024',
      icon: FiUsers,
      color: 'text-violet-500 bg-violet-500/10'
    },
    {
      title: 'Club Volunteering & Community Support',
      desc: 'Contributed to campus organization drives. Assisted with event setup, team coordination, and student engagement campaigns.',
      date: 'Aug 2024',
      icon: FiHeart,
      color: 'text-rose-500 bg-rose-500/10'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const }
    }
  };

  return (
    <section id="achievements" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-violet-600 dark:text-violet-400 tracking-wide uppercase">
            Achievements
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-4xl">
            My Milestones & Leadership
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Achievements Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl glass-card text-left flex flex-col md:flex-row items-start gap-5 relative overflow-hidden group shadow-md border border-slate-200 dark:border-slate-850"
            >
              {/* Decorative top strip */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Left Column (Icon) */}
              <div className={`p-4 rounded-xl flex-shrink-0 ${ach.color}`}>
                <ach.icon className="w-6 h-6" />
              </div>

              {/* Right Column (Content) */}
              <div className="space-y-2 flex-grow">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    {ach.title}
                  </h4>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded-md self-start sm:self-center">
                    {ach.date}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {ach.desc}
                </p>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
