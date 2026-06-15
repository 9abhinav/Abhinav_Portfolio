import { motion } from 'framer-motion';
import { FiAward, FiCloud } from 'react-icons/fi';
import { FaAws } from 'react-icons/fa';
import { SiSalesforce, SiMongodb } from 'react-icons/si';
import { PiCertificateFill } from 'react-icons/pi';

export function Certifications() {
  const certs = [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services (AWS)',
      date: '2025',
      icon: FaAws,
      color: 'text-orange-500 bg-orange-500/10'
    },
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified Architect Associate',
      issuer: 'Oracle',
      date: '2025',
      icon: FiCloud,
      color: 'text-red-500 bg-red-500/10'
    },
    {
      title: 'Salesforce Certified AI Associate',
      issuer: 'Salesforce',
      date: '2025',
      icon: SiSalesforce,
      color: 'text-sky-500 bg-sky-500/10'
    },
    {
      title: 'MongoDB Associate Developer',
      issuer: 'MongoDB Inc.',
      date: '2025',
      icon: SiMongodb,
      color: 'text-emerald-500 bg-emerald-500/10'
    },
    {
      title: 'Cambridge Certified Linguaskill',
      issuer: 'Cambridge University Press & Assessment',
      date: '2024',
      icon: PiCertificateFill,
      color: 'text-indigo-500 bg-indigo-500/10'
    }
  ];

  return (
    <section id="certifications" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-violet-600 dark:text-violet-400 tracking-wide uppercase">
            Certifications
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-4xl">
            My Professional Credentials
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-2xl glass-card text-left flex flex-col justify-between group relative overflow-hidden shadow-md border border-slate-200 dark:border-slate-800/80"
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="space-y-4">
                {/* Icon Header */}
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl inline-block ${cert.color}`}>
                    <cert.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500">{cert.date}</span>
                </div>

                {/* Content */}
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors line-clamp-2 leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Bottom Meta */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between text-xs font-mono text-slate-400 dark:text-slate-500">
                <span className="flex items-center space-x-1">
                  <FiAward className="text-violet-500 w-3.5 h-3.5" />
                  <span>Verified Credential</span>
                </span>
                <span className="opacity-0 group-hover:opacity-100 text-violet-500 dark:text-violet-400 font-semibold transition-opacity duration-300">
                  Active
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
