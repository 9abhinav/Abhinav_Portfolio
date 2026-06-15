import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode, SiCodechef } from 'react-icons/si';

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: ''
  });

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setStatus({ type: null, message: '' });

    // Placeholder credentials. User can replace these with their EmailJS values.
    const serviceId = 'YOUR_EMAILJS_SERVICE_ID';
    const templateId = 'YOUR_EMAILJS_TEMPLATE_ID';
    const publicKey = 'YOUR_EMAILJS_PUBLIC_KEY';

    if (serviceId === 'YOUR_EMAILJS_SERVICE_ID') {
      // Direct mock response since placeholder is set.
      // This allows the user to see the success state immediately during development.
      setTimeout(() => {
        setLoading(false);
        setStatus({
          type: 'success',
          message: 'Message sent successfully! (Setup EmailJS keys in Contact.tsx to send actual emails).'
        });
        formRef.current?.reset();
      }, 1200);
      return;
    }

    emailjs
      .sendForm(serviceId, templateId, formRef.current, {
        publicKey: publicKey
      })
      .then(
        () => {
          setLoading(false);
          setStatus({
            type: 'success',
            message: 'Your message has been sent successfully! I will get back to you shortly.'
          });
          formRef.current?.reset();
        },
        (error) => {
          setLoading(false);
          setStatus({
            type: 'error',
            message: `Failed to send message: ${error.text || 'Unknown error'}. Please try again later.`
          });
        }
      );
  };

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-violet-600 dark:text-violet-400 tracking-wide uppercase">
            Contact
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-800 dark:text-slate-100 sm:text-4xl">
            Get In Touch
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-fuchsia-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Contact Details Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 p-8 rounded-3xl glass border border-slate-200 dark:border-slate-800 text-left">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                Let's discuss your project
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                Have a job opening, a project idea, or just want to say hi? Feel free to contact me using the form or through my social media channels. I will respond within 24 hours.
              </p>

              {/* Items */}
              <div className="space-y-4 pt-4">
                <a
                  href="mailto:2300030815cseelge@gmail.com"
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-800 hover:border-violet-500/50 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                    <FiMail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">EMAIL ME</span>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 break-all">
                      2300030815cseelge@gmail.com
                    </span>
                  </div>
                </a>

                <a
                  href="tel:+917389480056"
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-800 hover:border-violet-500/50 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-300">
                    <FiPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">CALL ME</span>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      +91-7389480056
                    </span>
                  </div>
                </a>

                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-150 dark:border-slate-800 group">
                  <div className="p-3 rounded-xl bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 group-hover:bg-fuchsia-600 group-hover:text-white transition-colors duration-300">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">MY LOCATION</span>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Vijayawada, Andhra Pradesh, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social icons block */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
              <span className="text-xs font-mono text-slate-400 block">SOCIAL NETWORKS</span>
              <div className="flex items-center space-x-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-600 dark:text-slate-400 transition-all duration-300 cursor-pointer"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-600 dark:text-slate-400 transition-all duration-300 cursor-pointer"
                >
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://leetcode.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-600 dark:text-slate-400 transition-all duration-300 cursor-pointer"
                >
                  <SiLeetcode className="w-5 h-5" />
                </a>
                <a
                  href="https://codechef.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass border border-slate-200 dark:border-slate-800 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 text-slate-600 dark:text-slate-400 transition-all duration-300 cursor-pointer"
                >
                  <SiCodechef className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-7 p-8 rounded-3xl glass border border-slate-200 dark:border-slate-800 flex flex-col justify-center text-left">
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
              
              {/* Form Input fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="user_name" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="user_name"
                    name="user_name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="user_email" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="user_email"
                    name="user_email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm"
                  placeholder="Inquiry about software services..."
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-violet-500 transition-colors text-sm resize-none"
                  placeholder="Hey Abhinav, I would love to connect..."
                />
              </div>

              {/* Status Box */}
              {status.type && (
                <div className={`p-4 rounded-xl flex items-start space-x-2 text-sm ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                }`}>
                  {status.type === 'success' ? (
                    <FiCheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  ) : (
                    <FiAlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-6 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-600/50 text-white font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>{loading ? 'Sending Message...' : 'Send Message'}</span>
                <FiSend className={`w-4 h-4 transition-transform duration-300 ${loading ? 'translate-x-1 -translate-y-1' : ''}`} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
