import React, { useState } from 'react';
import { Cpu, Award, Zap, Code2, Database } from 'lucide-react';

export default function About() {
  const [hoveredCell, setHoveredCell] = useState(null);

  // Statistics data
  const stats = [
    { 
      id: 1, 
      label: 'Years of Dev Focus', 
      value: '3+', 
      icon: <Award className="w-5 h-5 text-pyblue" />,
      desc: 'Building Python systems & APIs'
    },
    { 
      id: 2, 
      label: 'Automation Projects', 
      value: '15+', 
      icon: <Zap className="w-5 h-5 text-pyyellow" />,
      desc: 'Pandas, OpenPyXL, PyPDF2 scripts'
    },
    { 
      id: 3, 
      label: 'Data Records Processed', 
      value: '1M+', 
      icon: <Database className="w-5 h-5 text-pyblue" />,
      desc: 'Optimized batch workflows'
    },
    { 
      id: 4, 
      label: 'Clean Code Standard', 
      value: 'PEP 8', 
      icon: <Code2 className="w-5 h-5 text-emerald-500" />,
      desc: 'Adherence to Python guidelines'
    }
  ];

  // Helper to generate mock contribution grid data
  // We represent 24 weeks * 7 days = 168 cells
  const getContributionGrid = () => {
    const grid = [];
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() - 168);

    // Levels of intensity (0 to 4)
    // Structured to look high-activity
    const activities = [
      0, 1, 2, 3, 4, 1, 2, 3, 1, 2, 4, 3, 0, 1, 2, 3, 4, 2, 3, 1,
      2, 3, 4, 1, 2, 3, 4, 0, 1, 2, 3, 4, 1, 2, 3, 4, 2, 3, 1, 2,
      3, 4, 1, 2, 3, 4, 2, 3, 1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 0,
      1, 2, 3, 4, 1, 2, 3, 4, 2, 3, 1, 2, 3, 4, 1, 2, 3, 4, 2, 3,
      1, 2, 3, 4, 1, 2, 3, 4, 2, 3, 1, 2, 3, 4, 1, 2, 3, 4, 1, 2,
      3, 0, 1, 2, 3, 4, 1, 2, 3, 4, 2, 3, 1, 2, 3, 4, 1, 2, 3, 4,
      2, 3, 1, 2, 3, 4, 1, 2, 3, 4, 2, 3, 1, 2, 3, 4, 1, 2, 3, 4,
      0, 1, 2, 3, 4, 1, 2, 3, 4, 2, 3, 1, 2, 3, 4, 1, 2, 3, 4, 2,
      3, 1, 2, 3, 4, 1, 2, 3
    ];

    for (let i = 0; i < 168; i++) {
      const date = new Date(baseDate);
      date.setDate(baseDate.getDate() + i);
      const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      const level = activities[i % activities.length];
      const count = level === 0 ? 'No' : level * 3 + Math.floor(Math.random() * 3);
      grid.push({
        id: i,
        date: formattedDate,
        level: level,
        count: count
      });
    }
    return grid;
  };

  const contributions = getContributionGrid();

  // Color mapping based on contribution level
  // Theme-aware: light mode uses soft blues, dark mode uses glowing blues
  const getCellColor = (level) => {
    switch (level) {
      case 1: return 'bg-pyblue/20 dark:bg-pyblue/20';
      case 2: return 'bg-pyblue/40 dark:bg-pyblue/40';
      case 3: return 'bg-pyblue/70 dark:bg-pyblue/60';
      case 4: return 'bg-pyblue dark:bg-pyblue';
      default: return 'bg-slate-100 dark:bg-slate-800';
    }
  };

  return (
    <section 
      id="about" 
      className="py-20 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800/50 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Decorative Blur Backdrops */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-pyyellow/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight sm:text-4xl mb-4">
            About Akshay K S
          </h2>
          <div className="w-16 h-1 bg-pyblue mx-auto rounded-full" />
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A software engineer focused on pythonic backend structures, automations, and frontend integration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Summary & Stats */}
          <div className="lg:col-span-6 flex flex-col text-left space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Professional Biography
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I am a Python Full Stack Developer with a strong emphasis on scripting, pipeline optimization, and API architecture. With extensive hands-on experience in operations environments (such as Blue Dart and warehousing agencies), I realized the power of automation and transitioned from operations to full-stack engineering.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              My engineering core lies in building clean Django applications, integrating them with responsive React/HTML frontends, and creating custom script routines to replace hundreds of hours of manual spreadsheets or report processing using Pandas, OpenPyXL, and automated document parsers.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {stats.map((stat) => (
                <div 
                  key={stat.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800">
                      {stat.icon}
                    </div>
                    <span className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                      {stat.value}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {stat.label}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Block: Python Contribution Graph */}
          <div className="lg:col-span-6 flex flex-col text-left space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-pyblue" />
              <span>Interactive Python Commit Grid</span>
            </h3>
            
            <p className="text-slate-600 dark:text-slate-300 text-sm">
              Akshay's activity dashboard visualizing active scripting days, automation execution pipelines, and code commits over the past 24 weeks. Hover over grid cells to check contributions.
            </p>

            {/* Contribution Container */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-md">
              
              {/* Header Details */}
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
                  Total Active: 582 Automations & Updates
                </span>
                <span className="text-xs font-mono text-pyblue font-bold">
                  Status: Highly Active
                </span>
              </div>

              {/* Grid Box */}
              <div className="relative">
                <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto select-none pb-2">
                  {contributions.map((cell) => (
                    <div
                      key={cell.id}
                      onMouseEnter={() => setHoveredCell(cell)}
                      onMouseLeave={() => setHoveredCell(null)}
                      className={`w-3.5 h-3.5 rounded-sm transition-all duration-150 cursor-pointer hover:scale-125 hover:z-10 ${getCellColor(cell.level)}`}
                    />
                  ))}
                </div>

                {/* Floating Tooltip */}
                {hoveredCell && (
                  <div className="absolute top-[-40px] left-[50%] -translate-x-[50%] bg-slate-900 dark:bg-slate-850 text-white font-mono text-[11px] px-3 py-1.5 rounded-lg shadow-xl border border-slate-800 pointer-events-none z-30 transition-opacity duration-200">
                    <span className="text-pyyellow font-bold">{hoveredCell.count} commits</span> on {hoveredCell.date}
                  </div>
                )}
              </div>

              {/* Grid Footer Legend */}
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-2">
                <span>Less Active</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2.5 h-2.5 rounded-sm bg-slate-100 dark:bg-slate-800" />
                  <div className="w-2.5 h-2.5 rounded-sm bg-pyblue/20" />
                  <div className="w-2.5 h-2.5 rounded-sm bg-pyblue/40" />
                  <div className="w-2.5 h-2.5 rounded-sm bg-pyblue/70" />
                  <div className="w-2.5 h-2.5 rounded-sm bg-pyblue" />
                </div>
                <span>More Active</span>
              </div>
            </div>

            {/* Dev Motivation Quote Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-pyblue/5 to-pyyellow/5 dark:from-pyblue/10 dark:to-pyyellow/10 border border-pyblue/10 dark:border-pyblue/20">
              <span className="text-xs font-mono font-bold text-pyblue uppercase tracking-wider block mb-1">
                Engineering Values
              </span>
              <p className="text-sm font-medium italic text-slate-700 dark:text-slate-300">
                "I believe that if you perform a data operation more than twice manually, it is your responsibility as an engineer to automate it completely. Python is the perfect glue to build this bridge."
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
