import React from 'react';
import { Calendar, Briefcase, FileSpreadsheet, ShieldAlert, Sparkles, Building2 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      id: 1,
      company: 'BLUE DART Express Ltd.',
      role: 'Operations & Process Automation Specialist',
      period: '2024 – Present',
      location: 'India',
      icon: <Building2 className="w-5 h-5 text-pyblue" />,
      bullets: [
        'Analyzed cargo dispatch reports and automated cargo validation flows, writing custom Python scripts that process logistics data tables.',
        'Engineered the Logistics Invoice Automation System to ingest carrier PDFs (using PyPDF2) and auto-reconcile weight records against delivery rates.',
        'Developed internal reporting templates utilizing OpenPyXL and Pandas to auto-generate weekly performance spreadsheets, saving the team 12+ manual operations hours per week.',
        'Collaborated on database sync protocols to log courier status updates, enhancing reporting accuracy across warehouse tracking terminals.'
      ]
    },
    {
      id: 2,
      company: 'FIT3PL Warehousing Pvt Ltd',
      role: 'Data Entry Operator & Script Developer',
      period: '2021 – 2024',
      location: 'India',
      icon: <FileSpreadsheet className="w-5 h-5 text-pyyellow" />,
      bullets: [
        'Managed high-volume warehouse stock records and intake logs, ensuring compliance with strict data entry validation standards.',
        'Created custom Pandas and Excel scripting routines to automate row sorting, duplicate removal, and inventory validation workflows.',
        'Re-engineered legacy warehouse tracking routines, converting multi-hour manual database exports into automated SQLite and MySQL scripts.',
        'Pioneered automation culture in operations by building custom tools that transformed operational bottlenecks into single-click script executions.'
      ]
    }
  ];

  return (
    <section 
      id="experience" 
      className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300 relative"
    >
      {/* Decorative side shape */}
      <div className="absolute top-1/3 left-5 w-64 h-64 bg-pyblue/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight sm:text-4xl mb-4">
            Professional Experience
          </h2>
          <div className="w-16 h-1 bg-pyblue mx-auto rounded-full" />
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A track record of leveraging developer skills directly inside operations environments to optimize efficiency and drive automation.
          </p>
        </div>

        {/* Timeline Component */}
        <div className="relative max-w-4xl mx-auto mt-12">
          
          {/* Vertical Connecting Line (Center line for desktop, left line for mobile) */}
          <div className="absolute left-8 md:left-[50%] md:-translate-x-[50%] top-4 bottom-4 w-1 bg-gradient-to-b from-pyblue via-slate-200 to-pyyellow dark:via-slate-800 rounded-full" />

          {/* Timeline Cards */}
          <div className="space-y-16">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Circle Indicator Icon on the line */}
                  <div className="absolute left-8 md:left-[50%] md:-translate-x-[50%] top-4 z-20 flex items-center justify-center w-8 h-8 rounded-full border-2 border-pyblue dark:border-pyyellow bg-white dark:bg-slate-950 shadow-md">
                    <span className="w-2.5 h-2.5 rounded-full bg-pyblue dark:bg-pyyellow animate-pulse" />
                  </div>

                  {/* Left Column (Spacing on opposite side of card) */}
                  <div className="hidden md:block md:w-[50%] px-12 text-right">
                    {/* Time Label placed opposite to the card */}
                    <div className={`flex items-center space-x-2 justify-end text-slate-500 dark:text-slate-400 font-mono text-sm font-semibold mb-1 ${
                      isEven ? 'justify-start' : 'justify-end'
                    }`}>
                      <Calendar className="w-4 h-4 text-pyblue" />
                      <span>{exp.period}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-405 dark:text-slate-500">{exp.location}</span>
                  </div>

                  {/* Card Block */}
                  <div className="w-full md:w-[50%] pl-16 md:pl-12 md:pr-12">
                    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                      
                      {/* Mobile Calendar and Location header */}
                      <div className="flex flex-wrap items-center gap-2 mb-3 md:hidden font-mono text-xs text-slate-550 dark:text-slate-450">
                        <Calendar className="w-3.5 h-3.5 text-pyblue" />
                        <span>{exp.period}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>

                      {/* Header details */}
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-850 group-hover:bg-pyblue/5 transition-colors duration-300 border border-slate-100 dark:border-slate-800">
                          {exp.icon}
                        </div>
                        <div className="text-left">
                          <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-pyblue transition-colors duration-250 leading-tight">
                            {exp.company}
                          </h4>
                          <span className="text-sm font-semibold text-slate-550 dark:text-slate-350 font-mono">
                            {exp.role}
                          </span>
                        </div>
                      </div>

                      {/* Timeline Bullet Points */}
                      <ul className="space-y-3.5 text-left border-t border-slate-100 dark:border-slate-800 pt-4">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li 
                            key={bIdx}
                            className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed flex items-start space-x-2"
                          >
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pyblue/60 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
