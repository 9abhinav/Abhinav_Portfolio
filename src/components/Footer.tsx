import { FiChevronUp } from 'react-icons/fi';

export function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full relative z-10 py-10 mt-12 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/20 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo and Copyright */}
        <div className="text-center md:text-left space-y-1">
          <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500">
            Abhinav.dev
          </span>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} Abhinav Dewangan. All rights reserved.
          </p>
        </div>

        {/* Info or small links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
          <a href="#about" className="hover:text-violet-500 transition-colors">About</a>
          <a href="#projects" className="hover:text-violet-500 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-violet-500 transition-colors">Experience</a>
          <a href="#contact" className="hover:text-violet-500 transition-colors">Contact</a>
        </div>

        {/* Scroll Back To Top Button */}
        <div>
          <button
            onClick={handleScrollToTop}
            className="p-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            aria-label="Scroll to top"
          >
            <FiChevronUp className="w-5 h-5 animate-pulse" />
          </button>
        </div>

      </div>
    </footer>
  );
}
