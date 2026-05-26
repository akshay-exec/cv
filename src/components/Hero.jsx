import React, { useState, useEffect } from 'react';
import { Terminal, Download, ArrowRight, Play, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import portraitImg from '../assets/akshay.png';

export default function Hero() {
  const subtitles = [
    'Django Developer',
    'Automation Engineer',
    'Backend Developer',
    'Problem Solver'
  ];

  const [currentText, setCurrentText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // Typewriter effect
  useEffect(() => {
    let timer;
    const fullText = subtitles[index];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Wait at the end of typing
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setIndex((prevIndex) => (prevIndex + 1) % subtitles.length);
          setTypingSpeed(150);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, index]);

  const handleDownloadCV = () => {
    // Premium Confetti trigger
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#3776AB', '#FFD43B', '#1F2937']
    });

    // Simulate download by displaying notification
    alert("CV download started! (Simulated PDF download for Akshay K S)");
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-24 pb-16 flex items-center bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden"
    >
      {/* Background Subtle Grid & Lighting Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-pyblue/5 dark:bg-pyblue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-pyyellow/5 dark:bg-pyyellow/10 rounded-full blur-3xl" />

      {/* Floating Python Code Tokens in Background */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block overflow-hidden">
        <span className="absolute top-28 left-[10%] text-slate-300 dark:text-slate-700 font-mono text-sm select-none animate-float">
          import django
        </span>
        <span className="absolute top-48 left-[5%] text-pyblue/20 dark:text-pyblue/30 font-mono text-2xl select-none animate-float-slow" style={{ animationDelay: '1.5s' }}>
          def get_skills():
        </span>
        <span className="absolute bottom-36 left-[8%] text-slate-300 dark:text-slate-700 font-mono text-sm select-none animate-float" style={{ animationDelay: '3s' }}>
          return [HTML, CSS, JS]
        </span>
        <span className="absolute top-24 right-[12%] text-pyyellow/20 dark:text-pyyellow/30 font-mono text-2xl select-none animate-float-slow" style={{ animationDelay: '2.5s' }}>
          class Developer:
        </span>
        <span className="absolute bottom-40 right-[15%] text-slate-300 dark:text-slate-700 font-mono text-sm select-none animate-float" style={{ animationDelay: '0.8s' }}>
          yield data
        </span>
        <span className="absolute bottom-20 right-[5%] text-slate-400 dark:text-slate-600 font-mono text-xs select-none animate-float-slow">
          pip install pandas
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Intro Details */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Mobile Profile Photo (Visible on mobile/tablet, hidden on desktop, rendered at top of page details) */}
            <div className="flex lg:hidden justify-center mb-8">
              <div className="relative p-1 rounded-full bg-gradient-to-tr from-pyblue via-white to-pyyellow shadow-xl dark:via-slate-900">
                <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-white dark:border-slate-950">
                  <img 
                    src={portraitImg} 
                    alt="Akshay K S" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0.5 right-0.5 bg-white dark:bg-slate-900 shadow-md p-1.5 rounded-full border border-slate-200 dark:border-slate-800">
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>
            </div>

            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 mb-6 w-fit animate-fade-in shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono font-medium tracking-wide">Available for Full-time Roles</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none mb-4">
              Akshay K S
            </h1>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-pyblue h-12 mb-6 flex items-center">
              <span>{currentText}</span>
              <span className="inline-block w-1.5 h-7 ml-1 bg-pyblue dark:bg-pyyellow animate-[pulse_1s_infinite]" />
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-xl">
              A passionate developer specializing in building production-ready web applications and robust automated pipeline tools. 
              I design clean APIs, structure scalable databases, and automate complex processes with a strict Python-centered developer mindset.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => scrollToSection('projects')}
                className="shimmer-effect flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-pyblue hover:bg-pyblue-dark text-white font-medium shadow-lg shadow-pyblue/20 hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={handleDownloadCV}
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium shadow-sm transition-all duration-300 cursor-pointer"
              >
                <Download className="w-4 h-4 text-pyblue" />
                <span>Download CV</span>
              </button>
            </div>
          </div>

          {/* Right Column: Profile Image + Code Box */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center gap-8">
            
            {/* Desktop Profile Photo (Hidden on mobile, visible on desktop, separated from terminal box) */}
            <div className="hidden lg:block relative select-none">
              <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-pyblue via-white to-pyyellow shadow-2xl dark:via-slate-900">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white dark:border-slate-950 shadow-inner">
                  <img 
                    src={portraitImg} 
                    alt="Akshay K S" 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="absolute bottom-1 right-1 bg-white dark:bg-slate-900 shadow-md p-2 rounded-full border border-slate-200 dark:border-slate-800">
                  <div className="w-4.5 h-4.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>
            </div>

            {/* Terminal-style Code Box Container */}
            <div className="relative w-full max-w-md">
              
              {/* Terminal-style Code Box */}
              <div className="w-full rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-900 text-left font-mono text-xs">
                {/* Header */}
                <div className="px-4 py-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/60 select-none">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    akshay_profile.py
                  </div>
                  <div className="w-4 h-4 text-slate-400 flex items-center justify-center">
                    <Play className="w-3 h-3 text-emerald-500 fill-emerald-500 cursor-pointer" />
                  </div>
                </div>

                {/* Editor Body */}
                <div className="p-5 overflow-x-auto leading-relaxed dark:text-slate-300 text-slate-700 min-h-[220px]">
                  <div>
                    <span className="text-violet-600 dark:text-purple-400">class</span>{' '}
                    <span className="text-pyblue font-bold">AkshayDeveloper</span>:
                  </div>
                  <div className="pl-4 mt-1">
                    <span className="text-violet-600 dark:text-purple-400">def</span>{' '}
                    <span className="text-amber-600 dark:text-amber-300">__init__</span>(self):
                  </div>
                  <div className="pl-8 mt-1">
                    <span className="text-slate-400">self</span>.name ={' '}
                    <span className="text-emerald-600 dark:text-emerald-400">"Akshay K S"</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">self</span>.role ={' '}
                    <span className="text-emerald-600 dark:text-emerald-400">"Full Stack Python Developer"</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">self</span>.primary_framework ={' '}
                    <span className="text-emerald-600 dark:text-emerald-400">"Django"</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">self</span>.automation = [
                    <span className="text-emerald-600 dark:text-emerald-400">"Pandas"</span>,{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">"OpenPyXL"</span>,{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">"PyPDF2"</span>
                    ]
                  </div>

                  <div className="pl-4 mt-3">
                    <span className="text-violet-600 dark:text-purple-400">def</span>{' '}
                    <span className="text-amber-600 dark:text-amber-300">get_mindset</span>(self):
                  </div>
                  <div className="pl-8 mt-1">
                    <span className="text-violet-600 dark:text-purple-400">return</span>{' '}
                    <span className="text-emerald-600 dark:text-emerald-400">"Write clean, scalable, automated code."</span>
                  </div>

                  <div className="mt-4 border-t border-slate-200 dark:border-slate-800 pt-3 text-[11px] text-slate-500">
                    <span># Output of python akshay_profile.py</span>
                  </div>
                  <div className="mt-1 text-slate-700 dark:text-slate-400">
                    &gt;&gt;&gt; Ready to build modern full-stack systems!
                  </div>
                </div>
              </div>

              {/* Backing decorative element */}
              <div className="absolute -bottom-2 -right-2 w-full h-full border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl -z-10" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
