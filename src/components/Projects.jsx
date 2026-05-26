import React, { useState } from 'react';
import { ExternalLink, Code, Database, Terminal, FileText, CheckCircle, RefreshCcw } from 'lucide-react';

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


export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Applications' },
    { id: 'automation', label: 'Automations & Scripting' }
  ];

  const projects = [
    {
      id: 'django_ecommerce',
      title: 'Django E-Commerce Platform',
      category: 'web',
      description: 'A full-featured backend engine for e-commerce stores built on Django REST Framework. Integrates customer user registrations, cart caching systems, stripe processing workflows, and multi-tier admin configurations.',
      tags: ['Python', 'Django', 'PostgreSQL', 'REST API', 'Stripe', 'JWT Authentication'],
      github: 'https://github.com/akshay-exec/Django-Ecommerce-Project.git',
      demo: '',
      preview: {
        type: 'stats',
        title: 'Platform Latencies',
        data: [
          { label: 'DB Query Time', val: '42ms' },
          { label: 'Token Expiry', val: '24hr' },
          { label: 'Checkout Success', val: '99.4%' }
        ]
      }
    },
    {
      id: 'excel_automation',
      title: 'Excel-Driven Sync Pipeline',
      category: 'automation',
      description: 'A robust database sync automation program utilizing Pandas to read, validate, and clean massive spreadsheet records, dynamically mapping raw cells to corporate relational tables.',
      tags: ['Python', 'Pandas', 'OpenPyXL', 'SQLite', 'Data Sync', 'CSV'],
      github: 'https://github.com/akshay-exec/excel-driven-automation-pipeline.git',
      demo: '',
      preview: {
        type: 'table',
        title: 'Sheet Row Mappings',
        headers: ['Row', 'ID Prefix', 'Validation', 'Time elapsed'],
        rows: [
          ['1', 'SYNC-AX', 'PASSED', '0.05s'],
          ['2', 'SYNC-BY', 'PASSED', '0.04s'],
          ['3', 'SYNC-CZ', 'PASSED', '0.03s']
        ]
      }
    },
    {
      id: 'outlook_pdf',
      title: 'Outlook Email PDF Downloader',
      category: 'automation',
      description: 'A custom scripting pipeline that polls local email folders, intercepts attachments, and downloads PDF invoices and waybills matching regular expression filters.',
      tags: ['Python', 'win32com', 'IMAP', 'Regular Expressions', 'Automation'],
      github: 'https://github.com/akshay-exec/outlook-pdf-downloader.git',
      demo: '',
      preview: {
        type: 'terminal',
        title: 'outlook_poll.py',
        logs: [
          '[INFO] Initialized Outlook API Connection...',
          '[POLL] Searching Inbox for keyword "invoice"',
          '[DOWNLOAD] Saved: blue_dart_manifest_2026.pdf',
          '[DONE] Job completed successfully.'
        ]
      }
    },
    {
      id: 'pdf_extractor_2',
      title: 'PDF Invoice Data Extractor II',
      category: 'automation',
      description: 'An advanced data parsing tool scanning corporate invoices, extracting structured billing key-value pairs, camelot tables, and exporting tabular datasets into JSON.',
      tags: ['Python', 'Camelot', 'PyPDF2', 'RegEx', 'JSON Export'],
      github: 'https://github.com/akshay-exec/pdf-invoice-data-extractor-2.git',
      demo: '',
      preview: {
        type: 'component',
        title: 'Extractor Config State',
        data: {
          confidence: '99.2%',
          parsingEngine: 'PDFMiner',
          exportFormat: 'JSON / CSV',
          threads: 'Multithreaded'
        }
      }
    },
    {
      id: 'pdf_merger',
      title: 'Graphical PDF Merger Tool',
      category: 'automation',
      description: 'A standalone desktop graphical helper built with Tkinter, enabling non-technical users to browse, order, merge, and preview multi-page PDF documents locally.',
      tags: ['Python', 'Tkinter', 'PyPDF2', 'GUI Layout', 'Desktop Application'],
      github: 'https://github.com/akshay-exec/pdf-merger-with-dialog.git',
      demo: '',
      preview: {
        type: 'component',
        title: 'GUI Tkinter States',
        data: {
          windowDim: '800x600',
          fileList: 'Loaded (12)',
          mergeEngine: 'PyPDF2.Merger',
          dialogState: 'Ready'
        }
      }
    },
    {
      id: 'waybill_splitter',
      title: 'PDF Waybill Splitter',
      category: 'automation',
      description: 'A high-throughput script scanning barcodes and splits long waybill documents into carrier-specific sub-files, sorting cargo items by delivery destinations.',
      tags: ['Python', 'PyMuPDF', 'Barcodes', 'File Manager', 'Splitting'],
      github: 'https://github.com/akshay-exec/pdf-waybill-splitter.git',
      demo: '',
      preview: {
        type: 'table',
        title: 'Waybill Splits Audit',
        headers: ['Doc ID', 'Carrier', 'Page Count', 'Status'],
        rows: [
          ['1042', 'Blue Dart', '14 Pages', 'SPLIT OK'],
          ['1043', 'FIT3PL', '8 Pages', 'SPLIT OK'],
          ['1044', 'DHL Express', '22 Pages', 'SPLIT OK']
        ]
      }
    },
    {
      id: 'missing_checker',
      title: 'Excel-PDF Manifest Auditor',
      category: 'automation',
      description: 'A data audit pipeline cross-referencing shipping manifests logged in Excel registers against physical folder systems to identify missing manifests.',
      tags: ['Python', 'Pandas', 'Audit Tool', 'Quality Check', 'File Operations'],
      github: 'https://github.com/akshay-exec/excel-pdf-missing-file-checker.git',
      demo: '',
      preview: {
        type: 'terminal',
        title: 'manifest_audit.py',
        logs: [
          '[SCAN] Directory: /warehouse/manifests/',
          '[AUDIT] Total records in sheet: 1,540',
          '[ALERT] Missing Manifest Found: MF-0291',
          '[REPORT] CSV report generated inside logs/'
        ]
      }
    },
    {
      id: 'pdf_extractor_1',
      title: 'PDF Invoice Data Extractor I',
      category: 'automation',
      description: 'The foundation text mining utility utilizing python regular expressions and pdfminer to parse carrier bills and structure datasets.',
      tags: ['Python', 're', 'PDFMiner', 'CSV Writer', 'Data Extraction'],
      github: 'https://github.com/akshay-exec/pdf-invoice-data-extractor.git',
      demo: '',
      preview: {
        type: 'stats',
        title: 'Extraction Stats',
        data: [
          { label: 'Extraction Time', val: '0.12s' },
          { label: 'Format Support', val: 'Text PDF' },
          { label: 'Regex Patterns', val: '45 Rules' }
        ]
      }
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(proj => proj.category === activeFilter);

  return (
    <section 
      id="projects" 
      className="py-20 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800/50 transition-colors duration-300 relative"
    >
      {/* Visual Accent */}
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pyblue/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight sm:text-4xl mb-4">
            Recent Project Showcases
          </h2>
          <div className="w-16 h-1 bg-pyblue mx-auto rounded-full" />
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A selective collection of web platforms and automation solutions showcasing database design, API assembly, and scripting.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex items-center justify-center space-x-2 mb-12">
          {filters.map((filt) => (
            <button
              key={filt.id}
              onClick={() => setActiveFilter(filt.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeFilter === filt.id
                  ? 'bg-pyblue text-white shadow-md shadow-pyblue/10 scale-105'
                  : 'bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {filt.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:border-pyblue/30 dark:hover:border-pyblue/30 transition-all duration-500 overflow-hidden group"
            >
              
              {/* Project Preview Area (Top half of card) */}
              <div className="p-6 bg-slate-50 dark:bg-slate-950/80 border-b border-slate-100 dark:border-slate-800/50 flex flex-col justify-center min-h-[190px] relative select-none">
                
                {/* Visual Label */}
                <span className="absolute top-4 left-4 inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-200 dark:bg-slate-900 text-slate-500 dark:text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-pyblue animate-pulse" />
                  <span>Preview: {project.preview.title}</span>
                </span>

                {/* 1. Terminal Preview */}
                {project.preview.type === 'terminal' && (
                  <div className="font-mono text-[11px] text-left text-slate-700 dark:text-slate-350 space-y-1 mt-6">
                    <div className="text-slate-400 dark:text-slate-500"># Run terminal routine</div>
                    {project.preview.data === undefined && project.preview.logs.map((log, idx) => (
                      <div key={idx} className="flex items-start space-x-1.5">
                        <span className="text-pyblue font-bold">&gt;</span>
                        <span>{log}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* 2. Stats Grid Preview */}
                {project.preview.type === 'stats' && (
                  <div className="grid grid-cols-3 gap-3 w-full mt-6">
                    {project.preview.data.map((stat, idx) => (
                      <div key={idx} className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/50 dark:border-slate-850 shadow-sm flex flex-col text-left">
                        <span className="text-[10px] font-mono font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-tight">
                          {stat.label}
                        </span>
                        <span className="text-sm font-bold text-pyblue font-mono mt-1">
                          {stat.val}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* 3. Sheet Table Preview */}
                {project.preview.type === 'table' && (
                  <div className="w-full mt-6 overflow-hidden rounded-xl border border-slate-200/60 dark:border-slate-800">
                    <table className="w-full text-left border-collapse text-[10px] font-mono">
                      <thead>
                        <tr className="bg-slate-200/50 dark:bg-slate-900 text-slate-500 dark:text-slate-400">
                          {project.preview.headers.map((h, i) => (
                            <th key={i} className="px-3 py-1.5 font-bold border-b border-slate-200 dark:border-slate-800">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {project.preview.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300">
                            <td className="px-3 py-1.5 border-b border-slate-200/30 dark:border-slate-800">{row[0]}</td>
                            <td className="px-3 py-1.5 border-b border-slate-200/30 dark:border-slate-800">{row[1]}</td>
                            <td className="px-3 py-1.5 font-bold text-emerald-500 border-b border-slate-200/30 dark:border-slate-800">{row[2]}</td>
                            <td className="px-3 py-1.5 border-b border-slate-200/30 dark:border-slate-800">{row[3]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* 4. Component State Preview */}
                {project.preview.type === 'component' && (
                  <div className="grid grid-cols-2 gap-3 w-full mt-6">
                    {Object.entries(project.preview.data).map(([key, val], idx) => (
                      <div key={idx} className="px-3 py-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/50 dark:border-slate-850 shadow-sm flex items-center justify-between text-left">
                        <span className="text-[10px] font-mono font-semibold text-slate-450 dark:text-slate-500 capitalize">{key}</span>
                        <span className="text-[11px] font-mono font-bold text-pyyellow dark:text-pyyellow font-semibold">{val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Project Info Area (Bottom half of card) */}
              <div className="p-6 flex-grow flex flex-col justify-between text-left">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-pyblue transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/40 dark:border-slate-700/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center space-x-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <a
                      href={project.github}
                      className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-950 text-white dark:bg-slate-800 dark:hover:bg-slate-750 transition-colors duration-200 shadow-sm cursor-pointer"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code Repo</span>
                    </a>
                    <a
                      href={project.demo}
                      className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-pyblue transition-all duration-200 shadow-sm cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
