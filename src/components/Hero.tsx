import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';
import { FiDownload, FiMail } from 'react-icons/fi';

const WORDS = ['Software Engineer', 'Full Stack Developer', 'AI/ML Enthusiast', 'Cloud Practitioner'];

export function Hero() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  // Typing effect
  useEffect(() => {
    if (subIndex === WORDS[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      const timeout = setTimeout(() => {
        setReverse(false);
        setIndex((prev) => (prev + 1) % WORDS.length);
      }, 100);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 30 : 60);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  const text = WORDS[index].substring(0, subIndex);

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      window.scrollTo({
        top: contactSection.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden z-10">
      {/* Background Decorative Blur Blobs */}
      <div className="blur-blob w-80 h-80 bg-violet-600/15 top-1/4 left-1/10 animate-pulse-slow" />
      <div className="blur-blob w-80 h-80 bg-cyan-600/10 bottom-1/4 right-1/10 animate-pulse-slow" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 text-left space-y-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass border border-slate-200 dark:border-slate-800 text-xs font-semibold text-violet-600 dark:text-violet-400 self-start"
            >
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-500"></span>
              </span>
              <span>Available for Opportunities</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <h3 className="text-lg md:text-xl font-medium text-slate-500 dark:text-slate-400">
                Hi, my name is
              </h3>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
                <span className="text-slate-800 dark:text-slate-100">Abhinav </span>
                <span className="gradient-text font-black">Dewangan</span>
              </h1>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-700 dark:text-slate-300 min-h-[40px]">
                I'm a <span className="text-violet-600 dark:text-violet-400">{text}</span>
                <span className="animate-pulse text-violet-500">|</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed"
            >
              Computer Science undergraduate specializing in building high-performance full-stack applications, secure payment gateways, and AI/ML models. Passionate about developer aesthetics and system designs.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a
                href="/resume.pdf"
                download="Abhinav_Dewangan_Resume.pdf"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <FiDownload className="w-5 h-5" />
                <span>Download Resume</span>
              </a>
              <button
                onClick={handleContactClick}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl glass border border-slate-200 dark:border-slate-800 hover:border-violet-500 dark:hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-700 dark:text-slate-300 font-medium transition-all duration-300 cursor-pointer"
              >
                <FiMail className="w-5 h-5" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center space-x-4 pt-4"
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-600 dark:text-slate-400 transition-all duration-300 cursor-pointer"
                title="GitHub"
              >
                <FaGithub className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-600 dark:text-slate-400 transition-all duration-300 cursor-pointer"
                title="LinkedIn"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-600 dark:text-slate-400 transition-all duration-300 cursor-pointer"
                title="LeetCode"
              >
                <SiLeetcode className="w-5 h-5" />
              </a>
              <a
                href="https://codechef.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-600 dark:text-slate-400 transition-all duration-300 cursor-pointer"
                title="CodeChef"
              >
                <SiCodechef className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Profile Photo */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-64 h-64 sm:w-80 sm:h-80"
            >
              {/* Animated Glow Ring */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 opacity-30 blur-2xl animate-float" />
              
              {/* Gradient Border Frame */}
              <div className="absolute -inset-[3px] rounded-3xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 opacity-70" />

              {/* Photo Card */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl glow-primary">
                <img
                  src="/profile.jpg"
                  alt="Abhinav Dewangan"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle bottom overlay for name tag */}
                <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/70 via-black/30 to-transparent backdrop-blur-[2px]">
                  <p className="text-white font-bold text-sm leading-tight">Abhinav Dewangan</p>
                  <p className="text-violet-300 text-xs font-mono mt-0.5">{"</ CSE Undergraduate />"}</p>
                </div>
              </div>

              {/* Decorative corner dots */}
              <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-violet-500 opacity-80 animate-pulse" />
              <div className="absolute -bottom-2 -left-2 w-3 h-3 rounded-full bg-cyan-500 opacity-80 animate-pulse" style={{ animationDelay: '1s' }} />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
