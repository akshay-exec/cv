import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import AIAssistant from './components/AIAssistant';
import { Terminal, Mail } from 'lucide-react';

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Keep track of theme state and apply class to documentElement
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Tracking cursor coordinates for background glow effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 relative select-none">
      
      {/* Interactive Background Cursor Glow */}
      <div className="cursor-glow" />

      {/* Navigation Layer */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Page Content Layout */}
      <main className="w-full">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Section */}
        <About />

        {/* 3. Skills Section */}
        <Skills />

        {/* 4. Projects Section */}
        <Projects />

        {/* 5. Experience Section */}
        <Experience />

        {/* 6. Contact Section */}
        <Contact />
      </main>

      {/* Floating AI Assistant Chat Bot */}
      <AIAssistant />

      {/* 7. Footer */}
      <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-800/80 py-12 transition-colors duration-300 font-sans relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Logo details */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-pyblue flex items-center justify-center text-white">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-mono font-bold text-base text-slate-800 dark:text-slate-100">
                akshay<span className="text-pyblue">.py</span>
              </span>
            </div>

            {/* Quote / Subtext */}
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              "Built with Python mindset & modern web technologies."
            </p>

            {/* Social Icons Links */}
            <div className="flex items-center space-x-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-pyblue text-slate-500 hover:text-pyblue dark:text-slate-400 dark:hover:text-pyblue bg-white dark:bg-slate-900 transition-all cursor-pointer shadow-sm"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-pyblue text-slate-500 hover:text-pyblue dark:text-slate-400 dark:hover:text-pyblue bg-white dark:bg-slate-900 transition-all cursor-pointer shadow-sm"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="mailto:akshay.dev.py@gmail.com" 
                aria-label="Email"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-pyblue text-slate-500 hover:text-pyblue dark:text-slate-400 dark:hover:text-pyblue bg-white dark:bg-slate-900 transition-all cursor-pointer shadow-sm"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

          </div>

          <div className="mt-8 border-t border-slate-200/50 dark:border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 dark:text-slate-500 gap-4">
            <span>© 2026 Akshay K S. All rights reserved.</span>
            <span className="font-mono">print("Thanks for visiting!")</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
