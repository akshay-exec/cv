import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles, MessageSquare } from 'lucide-react';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! I am Akshay's portfolio assistant. Feel free to ask about my skills, projects, and work experience, or click on the suggestions below!"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestions = [
    'Tell me about your Python skills',
    'Describe your automation projects',
    'What was your role at Blue Dart?',
    'How can I get in touch?'
  ];

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsgId = Date.now();
    const newMessages = [...messages, { id: userMsgId, sender: 'user', text }];
    setMessages(newMessages);
    setInputValue('');
    setIsTyping(true);

    // Generate response based on keywords
    setTimeout(() => {
      setIsTyping(false);
      const botResponseText = getBotResponse(text);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'bot', text: botResponseText }
      ]);
    }, 1000);
  };

  const getBotResponse = (input) => {
    const query = input.toLowerCase();

    if (query.includes('python') || query.includes('django') || query.includes('stack')) {
      return "Akshay's primary stack is Python and Django. He builds relational database applications, sets up REST APIs with token authentications, and wraps them in clean user interfaces. He maintains PEP 8 standards and focuses on speed and efficiency.";
    }
    if (query.includes('automation') || query.includes('script') || query.includes('pandas') || query.includes('openpyxl') || query.includes('pdf')) {
      return "He excels at process automation! He develops tools using Pandas, OpenPyXL, and PyPDF2 to parse vendor sheets, clean data anomalies, and export structured Excel files. He specializes in turning repetitive operations spreadsheets into 10-second automation routines.";
    }
    if (query.includes('blue dart') || query.includes('job') || query.includes('experience') || query.includes('fit3pl') || query.includes('work')) {
      return "Akshay has been working in Operations at BLUE DART Express Ltd. since 2024, automating daily logging tasks. Prior to that, he was a Data Entry Operator at FIT3PL Warehousing (2021-2024), where he created sorting utilities to speed up warehouse data grids.";
    }
    if (query.includes('contact') || query.includes('touch') || query.includes('email') || query.includes('hire') || query.includes('relocate')) {
      return "You can get in touch with Akshay via the Contact form on this website, or email him directly at akshay.dev.py@gmail.com. He is located in India and is open to remote roles or full-time relocation!";
    }
    if (query.includes('project') || query.includes('e-commerce') || query.includes('sorting')) {
      return "Akshay's portfolio showcases key projects: a Django E-Commerce app, an interactive personal portfolio, a Pandas Data Sorting tool, and a PDF Logistics Invoice parser. Check out the 'Projects' section above for live demo links!";
    }

    return "That's an interesting question! I am programmed to answer details regarding Akshay's Python/Django expertise, database designs, work at Blue Dart/FIT3PL, and automation scripts. Try clicking one of the suggestions below!";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Pulse Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant"
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-pyblue hover:bg-pyblue-dark text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group"
        >
          {/* Pulsing ring indicator */}
          <span className="absolute inset-0 rounded-full border-4 border-pyblue/20 animate-ping" />
          <Bot className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
          <span className="absolute -top-1 -right-1 bg-pyyellow text-slate-900 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-white">
            AI
          </span>
        </button>
      )}

      {/* Floating Panel */}
      {isOpen && (
        <div className="w-[340px] sm:w-[380px] h-[500px] flex flex-col rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden transition-all duration-300 animate-[fade-in_0.2s_ease-out]">
          
          {/* Header */}
          <div className="px-5 py-4 bg-slate-50 dark:bg-slate-950/80 border-b border-slate-200/50 dark:border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-pyblue/10 dark:bg-pyblue/20 flex items-center justify-center text-pyblue">
                <Bot className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-1">
                  <span>Akshay Bot</span>
                  <Sparkles className="w-3 h-3 text-pyyellow fill-pyyellow" />
                </h4>
                <span className="text-[10px] font-mono text-emerald-500 font-semibold flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1" />
                  Online
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl border border-slate-200/50 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-grow p-5 overflow-y-auto bg-slate-50/50 dark:bg-slate-900/30 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm text-left leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-pyblue text-white rounded-tr-none'
                      : 'bg-white dark:bg-slate-850 text-slate-700 dark:text-slate-350 border border-slate-200/50 dark:border-slate-800/80 rounded-tl-none shadow-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-pyblue animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-pyblue animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-pyblue animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestion Chips */}
          <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-wrap gap-1.5 max-h-[100px] overflow-y-auto select-none">
            {suggestions.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(sug)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200/80 dark:border-slate-800 text-[11px] font-medium text-slate-650 dark:text-slate-450 hover:bg-pyblue/5 hover:text-pyblue hover:border-pyblue/30 dark:hover:bg-pyblue/10 dark:hover:text-pyblue dark:hover:border-pyblue/40 transition-all cursor-pointer text-left leading-tight"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Text Input Footer */}
          <div className="p-3 border-t border-slate-200/50 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about Akshay's projects..."
                className="flex-grow px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-xl text-sm focus:outline-none focus:border-pyblue dark:focus:border-pyblue dark:text-white"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-pyblue hover:bg-pyblue-dark text-white shadow-md shadow-pyblue/15 hover:scale-105 transition-all cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      )}
    </div>
  );
}
