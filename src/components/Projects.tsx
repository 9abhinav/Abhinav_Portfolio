import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { FiEye, FiX, FiCalendar, FiUser } from 'react-icons/fi';

interface Project {
  title: string;
  subtitle: string;
  role: string;
  duration: string;
  desc: string;
  tech: string[];
  github: string;
  demo: string;
  features: string[];
  lessons: string;
  gradient: string;
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: 'ChefMinds',
      subtitle: 'Smart Recipe Recommendation Platform',
      role: 'Frontend Developer, UI/UX Designer',
      duration: 'Sep 2024 - Jan 2025',
      desc: 'A web application that delivers personalized recipe suggestions, nutritional information, and interactive chatbot guidance using NLP text processing.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python (NLP)', 'Chatbot API'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      features: [
        'Built dynamic recipe cards and customized filtering based on ingredients, dietary limits, and prep time.',
        'Integrated a Python machine learning engine with Node.js to recommend recipes based on user preference history.',
        'Designed an interactive chatbot interface using NLP to answer cooking questions and search ingredients in real-time.',
        'Optimized page loads and image sizes to maintain a sleek, highly responsive frontend experience.'
      ],
      lessons: 'Working on ChefMinds helped me bridge React with Express/MongoDB, managing state asynchronously and integrating multi-language code bases (Python backend and Node API).',
      gradient: 'from-violet-600 to-fuchsia-600'
    },
    {
      title: 'Stripe Payment Integration',
      subtitle: 'Secure E-Commerce Gateway',
      role: 'Full-Stack Developer',
      duration: 'July 2025 - Sep 2025',
      desc: 'A secure backend checkout engine and responsive frontend portal integrating the Stripe SDK, implementing JWT token authentication and role-based client controls.',
      tech: ['React.js', 'Spring Boot', 'Stripe API', 'MySQL', 'JWT', 'RESTful APIs', 'Hibernate'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      features: [
        'Implemented Stripe Webhooks to safely process real-time transaction events and update transactional records in MySQL.',
        'Created secure RESTful endpoints in Spring Boot with JWT authentication to distinguish user checkouts from admin logs.',
        'Configured role-based access controls to prevent unauthorized access to customer invoice history.',
        'Enabled a frictionless billing checkout flow with detailed status screens showing payment failures/successes.'
      ],
      lessons: 'This project deepened my understanding of OAuth and JWT security standards in Spring Boot, secure webhook validation, and tokenized payment architectures.',
      gradient: 'from-blue-600 to-cyan-500'
    },
    {
      title: 'Sentiment Analyzer',
      subtitle: 'NLP Feedback Classifier Model',
      role: 'Python Developer',
      duration: 'Jun 2024 - Aug 2024',
      desc: 'An NLP machine learning model configured to parse customer feedback datasets, classifying sentiments into positive, negative, and neutral categories.',
      tech: ['Python', 'NLP', 'Scikit-learn', 'NLTK', 'Machine Learning', 'Pandas'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      features: [
        'Preprocessed large customer datasets using tokenization, stop-word filtering, and word lemmatization via NLTK.',
        'Evaluated TF-IDF vectorization models paired with Support Vector Classifier (SVC) and Naive Bayes classifiers.',
        'Achieved high accuracy benchmarks in classifying sentiments, providing critical analytical insights for review platforms.',
        'Developed visual report matrices displaying confusion graphs, recall coefficients, and precision charts.'
      ],
      lessons: 'This Trainee project solidified my understanding of classification algorithms, feature extraction matrices, and statistical training practices in Scikit-learn.',
      gradient: 'from-cyan-500 to-emerald-500'
    }
  ];

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-violet-600 dark:text-violet-400 tracking-wide uppercase">
            Projects
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-4xl">
            My Featured Creations
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className="rounded-2xl glass-card text-left overflow-hidden flex flex-col justify-between group h-full shadow-lg border border-slate-200 dark:border-slate-800"
            >
              <div>
                {/* Banner Gradient */}
                <div className={`h-40 w-full bg-gradient-to-tr ${project.gradient} relative flex items-center justify-center p-6 text-white`}>
                  <div className="absolute inset-0 bg-slate-950/20" />
                  <div className="relative text-center">
                    <h4 className="text-2xl font-bold tracking-tight">{project.title}</h4>
                    <p className="text-xs text-white/80 font-mono mt-1">{project.subtitle}</p>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6 space-y-4">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                    {project.role}
                  </span>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {project.desc}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.slice(0, 3).map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300">
                        +{project.tech.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3 mt-4">
                <button
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center space-x-1 text-sm font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 transition-colors cursor-pointer"
                >
                  <FiEye className="w-4 h-4" />
                  <span>View Details</span>
                </button>

                <div className="flex items-center space-x-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 glass border border-slate-200 dark:border-slate-800 cursor-pointer"
                    title="Source Code"
                  >
                    <FaGithub className="w-4 h-4" />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 glass border border-slate-200 dark:border-slate-800 cursor-pointer"
                    title="Live Demo"
                  >
                    <FaExternalLinkAlt className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Modal Popup (AnimatePresence) */}
        <AnimatePresence>
          {activeProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3 }}
                className="relative bg-white dark:bg-slate-900 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl z-10 border border-slate-200 dark:border-slate-800"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-slate-950/20 text-white hover:bg-slate-950/40 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <FiX className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className={`h-48 w-full bg-gradient-to-tr ${activeProject.gradient} relative flex items-center justify-center p-8 text-white`}>
                  <div className="absolute inset-0 bg-slate-950/25" />
                  <div className="relative text-center">
                    <h3 className="text-3xl font-extrabold tracking-tight">{activeProject.title}</h3>
                    <p className="text-sm text-white/90 font-mono mt-1">{activeProject.subtitle}</p>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-6 md:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                  {/* Meta items */}
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div className="flex items-center space-x-1">
                      <FiUser className="w-4 h-4 text-violet-500" />
                      <span>{activeProject.role}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FiCalendar className="w-4 h-4 text-violet-500" />
                      <span>{activeProject.duration}</span>
                    </div>
                  </div>

                  {/* Overview */}
                  <div className="space-y-2 text-left">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-violet-500">Overview</h4>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm md:text-base">
                      {activeProject.desc}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div className="space-y-2 text-left">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-violet-500">Key Deliverables</h4>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                      {activeProject.features.map((feature, fIdx) => (
                        <li key={fIdx} className="leading-relaxed pl-1 marker:text-violet-500">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Lessons Learned */}
                  <div className="space-y-2 text-left border-t border-slate-100 dark:border-slate-800/80 pt-4">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-violet-500">Engineering Takeaways</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 italic leading-relaxed">
                      {activeProject.lessons}
                    </p>
                  </div>

                  {/* Technology badging inside modal */}
                  <div className="space-y-2 text-left pt-2">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-violet-500">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800/80 flex justify-end space-x-3">
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-4 py-2 text-sm font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={activeProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 px-4 py-2 text-sm font-semibold rounded-xl bg-violet-600 hover:bg-violet-700 text-white transition-colors cursor-pointer"
                  >
                    <FaExternalLinkAlt className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
