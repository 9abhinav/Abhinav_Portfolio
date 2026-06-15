import { motion } from 'framer-motion';

export function Skills() {
  const categories = [
    {
      title: 'Languages',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'SQL', level: 85 },
        { name: 'JavaScript', level: 80 },
        { name: 'C', level: 75 }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'Spring Boot', level: 88 },
        { name: 'React.js', level: 85 },
        { name: 'Node.js & Express', level: 82 },
        { name: 'Django', level: 78 },
        { name: 'Hibernate', level: 80 },
        { name: 'RESTful APIs & Microservices', level: 85 }
      ]
    },
    {
      title: 'Cloud, Databases & Tools',
      skills: [
        { name: 'AWS Cloud', level: 80 },
        { name: 'Git & GitHub', level: 90 },
        { name: 'Docker', level: 75 },
        { name: 'PostgreSQL & MySQL', level: 85 },
        { name: 'Linux OS', level: 80 },
        { name: 'NPM & VS Code', level: 85 }
      ]
    },
    {
      title: 'Software Engineering Concepts',
      skills: [
        { name: 'Data Structures & Algorithms', level: 88 },
        { name: 'Object-Oriented Programming (OOP)', level: 92 },
        { name: 'System Design Basics', level: 75 },
        { name: 'Multithreading & Concurrency', level: 78 },
        { name: 'Design Patterns (MVC, Singleton)', level: 80 }
      ]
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
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-violet-600 dark:text-violet-400 tracking-wide uppercase">
            Skills
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-4xl">
            My Technical Arsenal
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {categories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              variants={cardVariants}
              className="p-6 rounded-2xl glass-card text-left relative overflow-hidden group hover:shadow-xl transition-all duration-300"
            >
              {/* Highlight header border */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center space-x-2">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                <span>{category.title}</span>
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{skill.name}</span>
                      <span className="font-mono text-slate-500 dark:text-slate-400 text-xs">{skill.level}%</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800/80 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' as const, delay: 0.1 }}
                        className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic Skill Summary Badge Cloud */}
        <div className="mt-12 text-center">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4 uppercase tracking-wider">
            Soft Skills & Core Traits
          </p>
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {['Leadership', 'Team Collaboration', 'Communication', 'Stakeholder Management', 'Time Management', 'Agile Methodologies', 'Adaptability'].map((trait, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold glass border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
