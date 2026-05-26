import React, { useState } from 'react';
import { Cpu, Layout, Database, FileSpreadsheet, GitBranch, ArrowUpRight } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'backend', label: 'Backend Development', icon: <Cpu className="w-4 h-4" /> },
    { id: 'frontend', label: 'Frontend Dev', icon: <Layout className="w-4 h-4" /> },
    { id: 'database', label: 'Databases', icon: <Database className="w-4 h-4" /> },
    { id: 'automation', label: 'Scripting & Automation', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: 'tools', label: 'Developer Tools', icon: <GitBranch className="w-4 h-4" /> }
  ];

  const skillData = [
    // Backend
    { name: 'Python', level: 95, category: 'backend', rating: 'Expert' },
    { name: 'Django', level: 90, category: 'backend', rating: 'Expert' },
    { name: 'REST APIs', level: 85, category: 'backend', rating: 'Advanced' },

    // Frontend
    { name: 'HTML5 / CSS3', level: 85, category: 'frontend', rating: 'Advanced' },
    { name: 'JavaScript (ES6+)', level: 80, category: 'frontend', rating: 'Advanced' },
    { name: 'Bootstrap & Tailwind', level: 85, category: 'frontend', rating: 'Advanced' },
    { name: 'jQuery', level: 75, category: 'frontend', rating: 'Proficient' },

    // Database
    { name: 'MySQL', level: 80, category: 'database', rating: 'Advanced' },
    { name: 'SQLite', level: 85, category: 'database', rating: 'Advanced' },

    // Automation
    { name: 'Pandas (Data Science/Parsing)', level: 90, category: 'automation', rating: 'Expert' },
    { name: 'OpenPyXL (Excel Automation)', level: 90, category: 'automation', rating: 'Expert' },
    { name: 'PyPDF2 (PDF Automation)', level: 80, category: 'automation', rating: 'Advanced' },
    { name: 'VBA (Legacy Excel Macros)', level: 70, category: 'automation', rating: 'Proficient' },

    // Tools
    { name: 'Git & GitHub', level: 85, category: 'tools', rating: 'Advanced' }
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skillData 
    : skillData.filter(skill => skill.category === activeCategory);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'backend': return <Cpu className="w-4 h-4 text-pyblue" />;
      case 'frontend': return <Layout className="w-4 h-4 text-pyyellow" />;
      case 'database': return <Database className="w-4 h-4 text-pyblue" />;
      case 'automation': return <FileSpreadsheet className="w-4 h-4 text-emerald-500" />;
      case 'tools': return <GitBranch className="w-4 h-4 text-slate-700 dark:text-slate-300" />;
      default: return null;
    }
  };

  const getProgressColor = (category) => {
    switch (category) {
      case 'backend': return 'bg-pyblue';
      case 'frontend': return 'bg-pyyellow';
      case 'database': return 'bg-pyblue';
      case 'automation': return 'bg-emerald-500';
      default: return 'bg-slate-700 dark:bg-slate-300';
    }
  };

  return (
    <section 
      id="skills" 
      className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight sm:text-4xl mb-4">
            Technical Skill Matrix
          </h2>
          <div className="w-16 h-1 bg-pyblue mx-auto rounded-full" />
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A comprehensive overview of backend engines, frontend interfaces, script workflows, and databases I develop with.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer shadow-sm ${
                activeCategory === cat.id
                  ? 'bg-pyblue text-white shadow-md shadow-pyblue/20 scale-105'
                  : 'bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {cat.icon && cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className="p-4 sm:p-5 rounded-[1.25rem] bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 relative group overflow-hidden"
            >
              {/* Category indicator icon top right */}
              <div className="absolute top-3 right-3 p-1 rounded-[0.5rem] bg-slate-50 dark:bg-slate-850">
                {getCategoryIcon(skill.category)}
              </div>

              <div className="flex flex-col text-left">
                <span className="text-[9px] sm:text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5">
                  {skill.category}
                </span>
                
                <h4 className="text-sm sm:text-base font-bold text-slate-800 dark:text-white mb-3 pr-6 leading-tight">
                  {skill.name}
                </h4>

                {/* Progress Metric details */}
                <div className="flex justify-between items-end mb-2 font-mono text-[9px] sm:text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-semibold uppercase">
                    {skill.rating}
                  </span>
                  <span className="text-pyblue font-bold">{skill.level}%</span>
                </div>

                {/* Progress bar line */}
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${getProgressColor(skill.category)}`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>

              {/* Decorative bottom corner glow line */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pyblue to-pyyellow transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* Visual Callout block */}
        <div className="mt-16 p-8 rounded-[2rem] bg-slate-55 dark:bg-slate-900/50 border border-slate-205 dark:border-slate-800/50 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between text-left gap-6">
          <div className="space-y-2">
            <h4 className="font-bold text-slate-950 dark:text-white text-lg">
              Automations & Custom Utilities Specialization
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl">
              I specialize in creating custom command-line pipelines that bridge API backends, relational databases, and corporate file shares (Excel/PDF reports) for seamless sync tasks.
            </p>
          </div>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('projects');
              if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
            }}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 hover:border-pyblue text-slate-800 dark:text-slate-200 hover:text-pyblue text-sm font-semibold transition-all duration-300 cursor-pointer shadow-sm shrink-0"
          >
            <span>See Automation Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
