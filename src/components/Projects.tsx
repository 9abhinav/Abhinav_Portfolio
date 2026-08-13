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
  cardDesc?: string;
  tech: string[];
  github: string;
  demo: string;
  features: string[];
  lessons: string;
  gradient: string;
  image?: string;
  featured?: boolean;
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: 'InsightForge AI',
      subtitle: 'Multi-Agent AI Business Intelligence Platform',
      role: 'AI & Full-Stack Developer',
      duration: 'Jan 2026 - Present',
      desc: 'An enterprise-grade, multi-agent Business Intelligence platform that enables users to upload sales datasets and ask business questions in natural language. Built with LangGraph, FastAPI, PostgreSQL, React, and Docker, the platform coordinates specialized AI agents for SQL analysis, statistical analytics, trend detection, anomaly detection, insight synthesis, and automated executive reporting.',
      cardDesc: 'Multi-agent AI-powered Business Intelligence platform for automated data analysis, insights, anomaly detection, and executive reporting.',
      tech: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'React', 'Tailwind CSS', 'Pandas', 'Docker'],
      github: 'https://github.com/9abhinav/Multi-Agent-AI-Business-Intelligence-Platform',
      demo: 'https://insightforgeai.netlify.app/',
      image: '/insightforge-preview.png',
      featured: true,
      features: [
        'Multi-agent AI orchestration using LangGraph',
        'Natural-language business data analysis',
        'CSV data ingestion and PostgreSQL integration',
        'Safe Text-to-SQL query generation and validation',
        'Statistical analytics using Pandas',
        'Trend and KPI analysis',
        'Z-score and IQR-based anomaly detection',
        'Automated executive report generation',
        'Interactive charts and analytics dashboard',
        'Real-time multi-agent execution trace',
        'JWT authentication',
        'Dockerized deployment'
      ],
      lessons: 'Architected an autonomous multi-agent state graph using LangGraph, establishing safe Text-to-SQL query generation with execution guardrails, multi-stage statistical anomaly detection, and real-time execution tracing.',
      gradient: 'from-violet-600 via-indigo-600 to-cyan-500'
    },
    {
      title: 'CampusAssist AI',
      subtitle: 'AI-Powered Campus Assistance Platform',
      role: 'AI / FULL-STACK DEVELOPER',
      duration: '2025 - Present',
      desc: 'An AI-powered campus assistance platform that provides students with intelligent, context-aware support for university information, academic resources, campus services, and common student queries.',
      cardDesc: 'An AI-powered campus assistance platform that provides students with intelligent, context-aware support for university information, academic resources, campus services, and common student queries.',
      tech: ['React.js', 'Python', 'FastAPI', 'AI/ML', 'PostgreSQL', 'Docker'],
      github: 'https://github.com/9abhinav/CampusAssist-AI.git',
      demo: 'https://campusassist-ai.netlify.app/',
      featured: true,
      features: [
        'Intelligent natural language interface for campus queries and academic guidance',
        'FastAPI & Python powered conversational engine with contextual retrieval',
        'Responsive React.js web interface with dynamic search and chat support',
        'PostgreSQL integration for structured knowledge base and query tracking',
        'Docker containerization for seamless microservice orchestration',
        'High-efficiency RESTful API endpoints for real-time response generation'
      ],
      lessons: 'Engineered an end-to-end AI campus assistance system combining FastAPI microservices with React.js, optimizing contextual query resolution and containerizing services with Docker.',
      gradient: 'from-blue-600 via-indigo-600 to-violet-600'
    },
    {
      title: 'ChefMinds',
      subtitle: 'Smart Recipe Recommendation Platform',
      role: 'Frontend Developer, UI/UX Designer',
      duration: 'Sep 2024 - Jan 2025',
      desc: 'A web application that delivers personalized recipe suggestions, nutritional information, and interactive chatbot guidance using NLP text processing.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python (NLP)', 'Chatbot API'],
      github: 'https://github.com/9abhinav/ChefMind.git',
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
      github: 'https://github.com/9abhinav/Stripe_Payment_Integration.git',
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
      github: 'https://github.com/9abhinav/Sentiment_Analyzer.git',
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className="rounded-2xl glass-card text-left overflow-hidden flex flex-col justify-between group h-full shadow-lg border border-slate-200 dark:border-slate-800"
            >
              <div>
                {/* Banner Gradient or Image */}
                <div className={`h-44 w-full ${project.image ? 'bg-slate-900' : `bg-gradient-to-tr ${project.gradient}`} relative flex items-center justify-center p-6 text-white overflow-hidden group/img`}>
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover object-top opacity-70 group-hover/img:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                    </>
                  ) : (
                    <div className="absolute inset-0 bg-slate-950/20" />
                  )}

                  {project.featured && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-violet-600/90 text-white backdrop-blur-md border border-violet-400/30 z-10 shadow-sm">
                      ★ Featured
                    </span>
                  )}

                  <div className="relative z-10 text-center mt-auto pb-1">
                    <h4 className="text-2xl font-bold tracking-tight text-white drop-shadow-md">{project.title}</h4>
                    <p className="text-xs text-slate-200 font-mono mt-1 drop-shadow">{project.subtitle}</p>
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6 space-y-4">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                    {project.role}
                  </span>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {project.cardDesc || project.desc}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.slice(0, 4).map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300">
                        +{project.tech.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 mt-4">
                <button
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 transition-colors cursor-pointer"
                >
                  <FiEye className="w-4 h-4" />
                  <span>Details</span>
                </button>

                <div className="flex items-center space-x-1.5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 px-2 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 glass border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
                    title="GitHub Repository"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-white bg-violet-600 hover:bg-violet-700 transition-colors cursor-pointer"
                    title="Live Demo"
                  >
                    <FaExternalLinkAlt className="w-3 h-3" />
                    <span>Live Demo</span>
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
                  className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-slate-950/40 text-white hover:bg-slate-950/60 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <FiX className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className={`h-52 w-full ${activeProject.image ? 'bg-slate-950' : `bg-gradient-to-tr ${activeProject.gradient}`} relative flex items-center justify-center p-8 text-white overflow-hidden`}>
                  {activeProject.image ? (
                    <>
                      <img
                        src={activeProject.image}
                        alt={activeProject.title}
                        className="absolute inset-0 w-full h-full object-cover object-top opacity-60"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                    </>
                  ) : (
                    <div className="absolute inset-0 bg-slate-950/25" />
                  )}
                  <div className="relative z-10 text-center mt-auto">
                    <h3 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-md">{activeProject.title}</h3>
                    <p className="text-sm text-slate-200 font-mono mt-1 drop-shadow">{activeProject.subtitle}</p>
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
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-violet-500">Key Features & Architecture</h4>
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
