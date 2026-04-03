import React, { useState, useEffect, useRef, useCallback } from 'react';

// ==========================================
// 1. EMBEDDED ICONS (Zero Dependencies)
// ==========================================
const SvgIcon = ({ children, size = 24, strokeWidth = 2, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    {children}
  </svg>
);

const Linkedin = (props) => <SvgIcon {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></SvgIcon>;
const Mail = (props) => <SvgIcon {...props}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></SvgIcon>;
const BrainCircuit = (props) => <SvgIcon {...props}><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" /><path d="M9 13a4.5 4.5 0 0 0 3-1.4" /><path d="M6 8v2" /><path d="M5 15h2" /><path d="M12 20v2" /></SvgIcon>;
const Dna = (props) => <SvgIcon {...props}><path d="M2 15c6.667-6 13.333 0 20-6" /><path d="M9 22c1.798-1.998 2.518-3.995 2.808-5.993" /><path d="M15 2c-1.798 1.998-2.518 3.995-2.808 5.993" /><path d="m17 6-2.5-2.5" /><path d="m14 8-1-1" /><path d="m7 18 2.5 2.5" /><path d="m3.5 14.5.5.5" /><path d="m20 9 .5.5" /><path d="m6.5 9.5-.5.5" /><path d="m16 16-1-1" /></SvgIcon>;
const Layout = (props) => <SvgIcon {...props}><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><line x1="3" x2="21" y1="9" y2="9" /><line x1="9" x2="9" y1="21" y2="9" /></SvgIcon>;
const Activity = (props) => <SvgIcon {...props}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></SvgIcon>;
const Code2 = (props) => <SvgIcon {...props}><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></SvgIcon>;
const Database = (props) => <SvgIcon {...props}><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5V19A9 3 0 0 0 21 19V5" /><path d="M3 12A9 3 0 0 0 21 12" /></SvgIcon>;
const Terminal = (props) => <SvgIcon {...props}><polyline points="4 17 10 11 4 5" /><line x1="12" x2="20" y1="19" y2="19" /></SvgIcon>;
const Award = (props) => <SvgIcon {...props}><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" /></SvgIcon>;
const ArrowUpRight = (props) => <SvgIcon {...props}><line x1="7" x2="17" y1="17" y2="7" /><polyline points="7 7 17 7 17 17" /></SvgIcon>;
const Network = (props) => <SvgIcon {...props}><rect x="16" y="16" width="6" height="6" rx="1" /><rect x="2" y="16" width="6" height="6" rx="1" /><rect x="9" y="2" width="6" height="6" rx="1" /><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /><path d="M12 12V8" /></SvgIcon>;
const ShieldAlert = (props) => <SvgIcon {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M12 8v4" /><path d="M12 16h.01" /></SvgIcon>;

// ==========================================
// 2. LIGHTWEIGHT UTILITIES
// ==========================================

const useHackerText = (originalText) => {
  const [text, setText] = useState(originalText);
  const intervalRef = useRef(null);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+{}|:<>?~010101";

  const trigger = useCallback(() => {
    let iteration = 0;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setText((prev) => 
        originalText
          .split("")
          .map((letter, index) => {
            if(index < iteration) return originalText[index];
            return letters[Math.floor(Math.random() * letters.length)];
          })
          .join("")
      );
      if(iteration >= originalText.length){ 
        clearInterval(intervalRef.current);
      }
      iteration += 1 / 4; 
    }, 25);
  }, [originalText]);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return { text, trigger };
};

const Reveal = ({ children, delay = 0, className = "", direction = "up" }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay + 100); 

    return () => clearTimeout(timer);
  }, [delay]);

  const directionClasses = {
    up: 'translate-y-8',
    left: '-translate-x-8',
    right: 'translate-x-8'
  };

  return (
    <div
      className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0 translate-x-0' : `opacity-0 ${directionClasses[direction]}`} ${className}`}
    >
      {children}
    </div>
  );
};

// ==========================================
// 3. ZERO-LATENCY UI COMPONENTS (Pure CSS)
// ==========================================

const PremiumCard = ({ children, className = "", isFeatured = false }) => {
  return (
    <div
      className={`group relative h-full rounded-3xl p-[1px] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(6,182,212,0.3)] ${className}`}
    >
      <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-500 will-change-transform"
           style={{ background: isFeatured ? 'conic-gradient(from 0deg, transparent 70%, #06b6d4 85%, #d946ef 100%)' : 'conic-gradient(from 0deg, transparent 70%, rgba(255,255,255,0.1) 85%, rgba(255,255,255,0.4) 100%)' }} />
      
      {/* Inline styles added to prevent white backgrounds if Tailwind fails */}
      <div className="relative z-10 h-full rounded-[23px] bg-[#0a0a0a] flex flex-col overflow-hidden" style={{ backgroundColor: '#0a0a0a' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        
        {isFeatured && (
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        )}

        <div className="relative z-20 p-8 md:p-10 h-full flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
};

const SmoothLink = ({ children, href }) => {
  return (
    <a
      href={href}
      className="inline-block transition-all duration-300 hover:text-cyan-400 hover:-translate-y-1"
    >
      {children}
    </a>
  );
};

const TechTicker = () => {
  const tech = ["PyTorch", "TensorFlow", "Transformers", "Geometric DL", "LLMs", "Multi-Agent Systems", "RAG", "Python", "GNNs", "Computer Vision"];
  return (
    <div className="relative w-full overflow-hidden bg-[#020202] border-y border-white/5 py-8 z-20 flex items-center" style={{ backgroundColor: '#020202' }}>
      <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-transparent to-[#030303] z-10 pointer-events-none" />
      <div className="flex whitespace-nowrap animate-marquee w-max">
        {[...tech, ...tech].map((t, i) => (
          <span key={i} className="mx-8 text-2xl md:text-4xl font-black text-white/5 uppercase tracking-[0.2em] hover:text-cyan-500/40 transition-colors duration-300 cursor-default">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 4. MAIN SECTIONS
// ==========================================

const Preloader = ({ onComplete }) => {
  const [text, setText] = useState("");
  const [isFading, setIsFading] = useState(false);
  const lines = [
    "INITIALIZING_SYSTEM_CORE v2.0.4...",
    "LOADING_NEURAL_WEIGHTS [██████████] 100%",
    "ESTABLISHING_MULTI_AGENT_CONNECTION...",
    "RAG_PIPELINE: ACTIVE.",
    "GEOMETRIC_DEEP_LEARNING_MODULE: ONLINE.",
    "> ACCESS_GRANTED: ATHARV_WAINGADE_PORTFOLIO"
  ];

  useEffect(() => {
    let currentLine = 0;
    let currentChar = 0;
    let currentText = "";

    const typeWriter = setInterval(() => {
      if (currentLine >= lines.length) {
        clearInterval(typeWriter);
        setTimeout(() => setIsFading(true), 600);
        setTimeout(onComplete, 1200); 
        return;
      }

      currentText += lines[currentLine][currentChar];
      setText(currentText);
      currentChar++;

      if (currentChar >= lines[currentLine].length) {
        currentText += "\n";
        currentLine++;
        currentChar = 0;
      }
    }, 15);

    return () => clearInterval(typeWriter);
  }, [onComplete]); 

  return (
    // Inline background color fallback
    <div className={`fixed inset-0 z-[100] bg-[#020202] flex flex-col justify-center p-10 font-mono text-cyan-500 transition-opacity duration-500 ${isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`} style={{ backgroundColor: '#020202' }}>
      <div className="max-w-3xl mx-auto w-full">
        <div className="whitespace-pre-wrap text-sm md:text-base leading-relaxed">
          {text}
          <span className="animate-pulse inline-block w-2.5 h-4 bg-cyan-500 ml-1 align-middle"></span>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#020202]/95 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <a href="#home" className="text-2xl font-black tracking-tighter text-white flex items-center gap-1 group relative">
          <span className="group-hover:text-cyan-400 transition-colors duration-300">AW</span>
          <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse"></span>
        </a>
        <div className="hidden md:flex space-x-12 text-sm font-bold tracking-widest uppercase text-gray-400">
          <SmoothLink href="#experience">Experience</SmoothLink>
          <SmoothLink href="#projects">Projects</SmoothLink>
          <SmoothLink href="#skills">Skills</SmoothLink>
        </div>
        <SmoothLink href="mailto:waingadeatharvk@gmail.com">
          <div className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none group">
            <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#06b6d4_0%,#d946ef_50%,#06b6d4_100%)] opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-[#050505] px-8 py-1 text-xs font-bold uppercase tracking-widest text-white transition-all duration-300 hover:bg-transparent" style={{ backgroundColor: '#050505' }}>
              Initialize Contact
            </span>
          </div>
        </SmoothLink>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { text: titleText, trigger: triggerTitle } = useHackerText("Intelligent Systems");
  
  useEffect(() => { triggerTitle(); }, [triggerTitle]);

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center relative px-6 pt-20 overflow-hidden bg-[#030303]" style={{ backgroundColor: '#030303' }}>
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none mask-bottom z-0">
        <div className="cyber-grid opacity-40"></div>
      </div>

      <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] bg-cyan-600/10 rounded-full filter blur-[100px] animate-blob pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] right-[10%] w-[35vw] h-[35vw] bg-fuchsia-600/10 rounded-full filter blur-[100px] animate-blob animation-delay-2000 pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-start justify-center">
        
        <Reveal delay={100}>
          <div className="inline-flex items-center space-x-3 px-5 py-2.5 rounded-full bg-[#111]/80 backdrop-blur-sm border border-white/10 mb-10 border-l-4 border-l-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
            <div className="relative flex items-center justify-center w-3 h-3">
              <span className="absolute w-full h-full rounded-full bg-cyan-400 opacity-40 animate-ping"></span>
              <span className="relative w-2 h-2 rounded-full bg-cyan-400"></span>
            </div>
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-gray-300">System Status: Open For Opportunities</span>
          </div>
        </Reveal>
        
        <Reveal delay={200}>
          <h1 
            className="text-[11vw] md:text-[8.5rem] lg:text-[10rem] font-black tracking-tighter text-white mb-4 leading-[0.85] uppercase"
            onMouseEnter={triggerTitle}
          >
            Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-indigo-500 drop-shadow-lg">
              {titleText}
            </span>
            <span className="text-fuchsia-500">.</span>
          </h1>
        </Reveal>
        
        <Reveal delay={300}>
          <div className="mt-12 max-w-4xl border-l-[3px] border-white/10 pl-8 ml-2">
            <p className="text-xl md:text-3xl text-gray-400 font-light leading-relaxed tracking-wide shadow-black drop-shadow-md">
              I am <strong className="text-white font-bold tracking-normal">Atharv Waingade</strong>.
              Architecting <span className="text-cyan-300 font-medium">agentic systems</span>, <span className="text-fuchsia-300 font-medium">geometric deep learning</span> models, and production-scale AI pipelines.
            </p>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-10 mt-20">
            <a 
              href="#projects"
              className="group relative px-10 py-5 bg-white text-black font-black uppercase tracking-[0.15em] text-sm overflow-hidden rounded-sm hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300"
            >
              <div className="absolute inset-0 w-full h-full bg-cyan-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0 will-change-transform"></div>
              <span className="relative z-10 flex items-center gap-3">
                Deploy Work <ArrowUpRight className="group-hover:rotate-45 transition-transform duration-300" size={18} />
              </span>
            </a>
            
            <div className="flex items-center space-x-8 text-gray-500">
              <SmoothLink href="https://www.linkedin.com/in/waingadean">
                <Linkedin size={28} />
              </SmoothLink>
              <SmoothLink href="mailto:waingadeatharvk@gmail.com">
                <Mail size={28} />
              </SmoothLink>
            </div>
          </div>
        </Reveal>
      </div>
      
      <div className="absolute bottom-12 right-12 flex flex-col items-center animate-bounce text-gray-600 font-mono text-xs pointer-events-none tracking-widest z-10">
        <span>SCROLL_DOWN</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-gray-600 to-transparent mt-3"></div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <Reveal delay={500}>
          <div className="flex items-center gap-8 mb-24">
            <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase">
              Runtime<span className="text-cyan-500 opacity-40">/Exp</span>
            </h2>
            <div className="h-[2px] flex-grow bg-gradient-to-r from-cyan-500/30 to-transparent mt-4"></div>
          </div>
        </Reveal>
        
        <Reveal delay={600}>
          <PremiumCard className="w-full">
            <div className="flex flex-col lg:flex-row gap-16">
              <div className="lg:w-1/3 border-b lg:border-b-0 lg:border-r border-white/5 pb-10 lg:pb-0 lg:pr-12">
                 <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-fuchsia-500/10 text-fuchsia-400 font-mono text-xs mb-8 border border-fuchsia-500/20 tracking-widest">
                  <Terminal size={14} /> EXECUTING: INTERN.EXE
                </div>
                <h3 className="text-4xl lg:text-5xl font-black text-white mb-3 leading-tight tracking-tight">AI/ML Engineer</h3>
                <p className="text-2xl text-cyan-400 font-light mb-8">Code Crafters Services</p>
                <div className="text-gray-500 font-mono text-sm tracking-widest uppercase">
                  [ Duration: 6 Months ]
                </div>
              </div>
              
              <div className="lg:w-2/3 space-y-12">
                <div className="relative pl-10 group">
                  <div className="absolute left-[-4px] top-2.5 w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_15px_#06b6d4] group-hover:scale-150 transition-transform duration-300"></div>
                  <div className="absolute left-0 top-6 bottom-[-3rem] w-[2px] bg-gradient-to-b from-cyan-500/50 to-white/10"></div>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">Agentic Architecture</h4>
                  <p className="text-gray-400 leading-relaxed text-lg font-light">Architected a modular multi-agent system utilizing a planner–executor–evaluator framework to autonomously decompose and solve complex, multi-step reasoning tasks.</p>
                </div>

                <div className="relative pl-10 group">
                  <div className="absolute left-[-4px] top-2.5 w-2.5 h-2.5 rounded-full bg-fuchsia-500 shadow-[0_0_15px_#d946ef] group-hover:scale-150 transition-transform duration-300"></div>
                  <div className="absolute left-0 top-6 bottom-[-3rem] w-[2px] bg-gradient-to-b from-fuchsia-500/50 to-white/10"></div>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">RAG & Context Grounding</h4>
                  <p className="text-gray-400 leading-relaxed text-lg font-light">Engineered high-performance Retrieval-Augmented Generation (RAG) pipelines, drastically improving the contextual accuracy and hallucination-resistance of LLM chatbots.</p>
                </div>

                <div className="relative pl-10 group">
                  <div className="absolute left-[-4px] top-2.5 w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_15px_#06b6d4] group-hover:scale-150 transition-transform duration-300"></div>
                   <div className="absolute left-0 top-6 bottom-[-3rem] w-[2px] bg-gradient-to-b from-cyan-500/50 to-white/10"></div>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">Document Intelligence Engine</h4>
                  <p className="text-gray-400 leading-relaxed text-lg font-light">Spearheaded a vision-language system converting raw OCR invoice data into highly structured JSON and relational schemas for automated processing.</p>
                </div>
                
                <div className="relative pl-10 group">
                  <div className="absolute left-[-4px] top-2.5 w-2.5 h-2.5 rounded-full bg-fuchsia-500 shadow-[0_0_15px_#d946ef] group-hover:scale-150 transition-transform duration-300"></div>
                  <h4 className="text-xl md:text-2xl font-bold text-white mb-3 tracking-tight">Massive-Scale Data Pipelines</h4>
                  <p className="text-gray-400 leading-relaxed text-lg font-light">Processed highly complex datasets (e.g., voter records), building automated ETL pipelines for extraction, intensive topological cleaning, and normalization.</p>
                </div>
              </div>
            </div>
          </PremiumCard>
        </Reveal>
      </div>
    </section>
  );
};

const Projects = () => {
  const { text: projTitle, trigger } = useHackerText("DEPLOYMENTS");
  
  const projectsData = [
    {
      title: "3D RNA Structure Prediction",
      status: "Q1 Publication Ready",
      icon: Dna,
      isFeatured: true,
      colSpan: "lg:col-span-2",
      description: "A state-of-the-art hybrid GNN–Transformer architecture for predicting 3D RNA coordinates from sequences. Evaluated using TM-score and GDT-TS, achieving near-experimental performance levels.",
      metrics: [
        { label: "Core Tech", val: "Geometric Self-Attention" },
        { label: "Graph Type", val: "Adaptive EGNN" },
        { label: "Embeddings", val: "Rotary Positional" }
      ],
      tags: ["PyTorch", "GNN", "Transformers", "Geometric DL", "API"]
    },
    {
      title: "Autonomous Agent System",
      icon: Network,
      colSpan: "lg:col-span-1",
      description: "Modular multi-agent framework orchestrating role-specific LLMs (planner, coder, evaluator) to solve structured reasoning workflows via RAG memory.",
      tags: ["LLMs", "Multi-Agent", "RAG", "Python"]
    },
    {
      title: "AI Civil Layout Planner",
      icon: Layout,
      colSpan: "lg:col-span-1",
      description: "Constraint-aware system combining rule-based heuristics with ML for automated spatial layout generation and iterative visual planning.",
      tags: ["ML", "Optimization", "Algorithms"]
    },
    {
      title: "Brain Tumor CNN Detection",
      icon: Activity,
      colSpan: "lg:col-span-2",
      description: "Custom Convolutional Neural Network classifier designed for high-recall MRI scan analysis, featuring end-to-end augmentation and evaluation pipelines.",
      tags: ["Computer Vision", "CNN", "TensorFlow", "Medical AI"]
    }
  ];

  return (
    <section id="projects" className="py-32 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <Reveal delay={700}>
          <div className="flex items-end justify-between mb-24" onMouseEnter={trigger}>
            <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase leading-none">
              {projTitle}<span className="text-fuchsia-500">.</span>
            </h2>
            <div className="hidden md:block text-right mb-2">
               <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-1">Selected Output</p>
               <p className="text-cyan-400 font-mono font-bold tracking-widest">TOTAL: 0{projectsData.length}</p>
            </div>
          </div>
        </Reveal>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((proj, idx) => (
            <Reveal key={idx} delay={800 + (idx * 50)} className={proj.colSpan}>
              <PremiumCard isFeatured={proj.isFeatured} className="flex flex-col">
                <div className="flex justify-between items-start mb-10">
                  <div className={`p-5 rounded-2xl ${proj.isFeatured ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' : 'bg-white/5 text-gray-400 border border-white/10'}`}>
                    <proj.icon size={36} strokeWidth={1.5} />
                  </div>
                  {proj.status && (
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30">
                      <Award size={16} className="text-amber-400" />
                      <span className="text-xs font-bold uppercase tracking-[0.15em] text-amber-400">{proj.status}</span>
                    </div>
                  )}
                </div>
                
                <h3 className="text-3xl md:text-4xl font-black text-white mb-5 tracking-tight">
                  {proj.title}
                </h3>
                
                <p className="text-gray-400 text-lg md:text-xl font-light mb-10 leading-relaxed max-w-3xl flex-grow">
                  {proj.description}
                </p>

                {proj.metrics && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                    {proj.metrics.map((metric, i) => (
                      <div key={i} className="border border-white/10 bg-[#111] rounded-xl p-5" style={{ backgroundColor: '#111' }}>
                        <div className="text-[10px] font-mono text-gray-500 mb-2 uppercase tracking-widest">{metric.label}</div>
                        <div className="text-sm font-bold text-white tracking-wide">{metric.val}</div>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="flex flex-wrap gap-3 mt-auto pt-8 border-t border-white/10">
                  {proj.tags.map((tag, index) => (
                    <span key={index} className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 bg-white/[0.03] border border-white/10 px-4 py-2 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </PremiumCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-40 px-6 relative z-10 bg-[#050505] border-y border-white/5" style={{ backgroundColor: '#050505' }}>
      <div className="max-w-7xl mx-auto">
        <Reveal delay={900}>
          <h2 className="text-5xl md:text-8xl font-black text-white mb-24 tracking-tighter text-center uppercase">
            Neural <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">Weights</span>
          </h2>
        </Reveal>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Reveal delay={950} className="md:col-span-2 md:row-span-2">
            <PremiumCard className="!p-12 bg-[#111] border-white/5">
              <BrainCircuit size={48} className="text-purple-400 mb-10" />
              <h3 className="text-4xl font-black text-white mb-8 uppercase tracking-tight leading-tight">Deep Learning<br/>Architectures</h3>
              <div className="flex flex-wrap gap-3">
                {["Graph Neural Networks (GNN)", "Transformers", "CNN", "RNN", "Transfer Learning", "Agentic Systems", "RAG"].map((skill, i) => (
                  <span key={i} className="px-5 py-2.5 bg-purple-500/10 text-purple-200 border border-purple-500/20 rounded-lg text-sm font-bold tracking-wide">
                    {skill}
                  </span>
                ))}
              </div>
            </PremiumCard>
          </Reveal>

          <Reveal delay={1000} className="md:col-span-2">
            <PremiumCard className="!p-10 bg-[#111] border-white/5">
              <Database size={36} className="text-cyan-400 mb-8" />
              <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">Frameworks & ML</h3>
              <div className="flex flex-wrap gap-2.5">
                {["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "SVM", "KNN", "Clustering"].map((skill, i) => (
                  <span key={i} className="px-4 py-2 bg-cyan-500/10 text-cyan-200 border border-cyan-500/20 rounded-md text-xs font-bold tracking-wide">
                    {skill}
                  </span>
                ))}
              </div>
            </PremiumCard>
          </Reveal>

          <Reveal delay={1050} className="md:col-span-1">
            <PremiumCard className="!p-10 bg-[#111] border-white/5">
              <Code2 size={32} className="text-gray-400 mb-8" />
              <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-tight">Core</h3>
              <div className="flex flex-col gap-3">
                {["Python", "NumPy", "Pandas"].map((skill, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-400 font-mono text-sm">
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full"></div> {skill}
                  </div>
                ))}
              </div>
            </PremiumCard>
          </Reveal>

          <Reveal delay={1100} className="md:col-span-1">
            <PremiumCard className="!p-10 bg-[#111] border-white/5">
              <ShieldAlert size={32} className="text-fuchsia-400 mb-8" />
              <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-tight">Metrics</h3>
              <div className="flex flex-col gap-3">
                {["TM-score", "GDT-TS", "F1-Score", "Accuracy"].map((skill, i) => (
                  <div key={i} className="flex items-center gap-3 text-fuchsia-200 font-mono text-sm">
                    <div className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full"></div> {skill}
                  </div>
                ))}
              </div>
            </PremiumCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section className="py-40 px-6 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="md:w-1/3">
          <Reveal delay={1200}>
             <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter uppercase sticky top-32 leading-none">
              Base<br/><span className="text-white/20">Knowledge</span>
            </h2>
          </Reveal>
        </div>
        
        <div className="md:w-2/3 space-y-16">
          <Reveal delay={1250}>
            <div className="relative pl-12 border-l-2 border-white/10 group">
               <div className="absolute left-[-7px] top-2.5 w-3 h-3 rounded bg-cyan-500 shadow-[0_0_20px_#06b6d4]"></div>
               <div className="inline-block px-4 py-1.5 bg-[#111] border border-white/10 text-cyan-400 font-mono text-xs rounded mb-6 tracking-widest">
                 2023 — 2026
               </div>
               <h3 className="text-4xl font-black text-white mb-3 tracking-tight">B.Tech Computer Engineering</h3>
               <p className="text-gray-400 text-xl font-light">Rajarambapu Institute of Technology, Walwa</p>
            </div>
          </Reveal>
          
          <Reveal delay={1300}>
            <div className="relative pl-12 border-l-2 border-white/10 opacity-60 group hover:opacity-100 transition-opacity duration-500">
               <div className="absolute left-[-7px] top-2.5 w-3 h-3 rounded bg-gray-600"></div>
               <div className="inline-block px-4 py-1.5 bg-[#111] border border-white/10 text-gray-400 font-mono text-xs rounded mb-6 tracking-widest">
                 2020 — 2023
               </div>
               <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">Associate&apos;s Degree</h3>
               <p className="text-gray-500 text-xl font-light">New Polytechnic Kolhapur, Kolhapur</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 relative z-10 bg-[#010101] border-t border-white/5" style={{ backgroundColor: '#010101' }}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-12">
        <Reveal delay={1400}>
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-6 uppercase">Atharv Waingade</h2>
            <p className="text-gray-500 text-lg md:text-xl max-w-md font-light leading-relaxed">
              Architecting scalable, reliable, and reasoning-capable AI systems for the future.
            </p>
          </div>
        </Reveal>
        
        <Reveal delay={1450}>
          <div className="flex flex-col items-start md:items-end gap-5">
            <SmoothLink href="mailto:waingadeatharvk@gmail.com">
              <span className="text-xl md:text-2xl font-mono text-cyan-400 hover:text-white transition-colors border-b border-cyan-400/30 pb-2">
                waingadeatharvk@gmail.com
              </span>
            </SmoothLink>
            <div className="flex flex-wrap gap-4 mt-2 text-gray-500 font-mono text-sm tracking-widest uppercase">
               <span>Maharastra, India</span>
               <span className="hidden sm:inline">•</span>
               <span>+91 7249805342</span>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};

// ==========================================
// 6. MAIN APPLICATION ENTRANCE
// ==========================================

export default function App() {
  const [booted, setBooted] = useState(false);

  return (
    // Added solid inline background color fallback just in case Tailwind 404s
    <div className="min-h-screen bg-[#030303] text-gray-100 font-sans overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-100" style={{ backgroundColor: '#030303', color: '#f3f4f6', minHeight: '100vh' }}>
      
      <style>{`
        /* Smooth scrolling natively handled by browser */
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #030303; }
        ::-webkit-scrollbar-thumb { background: #222; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #06b6d4; }

        /* Hardware Accelerated CSS Backgrounds (Zero JS, Zero Lag) */
        .ambient-orbs {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          z-index: 0; pointer-events: none;
        }
        
        /* 3D CYBER GRID - Pure CSS rendering */
        .cyber-grid {
          position: absolute;
          bottom: -20%; left: -50%;
          width: 200%; height: 100%;
          background-image:
            linear-gradient(to right, rgba(6, 182, 212, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(217, 70, 239, 0.15) 1px, transparent 1px);
          background-size: 60px 60px;
          transform: perspective(600px) rotateX(75deg);
          animation: gridMove 2s linear infinite;
          transform-origin: bottom center;
          will-change: transform;
        }
        .mask-bottom {
          mask-image: linear-gradient(to bottom, transparent 20%, black 100%);
        }
        @keyframes gridMove {
          0% { transform: perspective(600px) rotateX(75deg) translateY(0); }
          100% { transform: perspective(600px) rotateX(75deg) translateY(60px); }
        }

        /* INFINITE TECH TICKER */
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          will-change: transform;
        }
        
        /* Static Noise - No SVG recalculation per frame */
        .noise-overlay {
          position: fixed; inset: 0; z-index: 1; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: 0.03; 
        }

        /* Scanline for preloader */
        .crt-scanline::before {
          content: " "; display: block; position: absolute; top: 0; left: 0; bottom: 0; right: 0;
          background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
          z-index: 2; background-size: 100% 2px, 3px 100%; pointer-events: none;
        }

        @keyframes blob {
          0% { transform: translate3d(0px, 0px, 0) scale(1); }
          33% { transform: translate3d(40px, -50px, 0) scale(1.05); }
          66% { transform: translate3d(-20px, 30px, 0) scale(0.95); }
          100% { transform: translate3d(0px, 0px, 0) scale(1); }
        }
        .animate-blob { animation: blob 20s infinite alternate ease-in-out; will-change: transform; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>

      {!booted && <Preloader onComplete={() => setBooted(true)} />}

      {booted && (
        <div className="transition-opacity duration-1000 ease-in-out relative z-10">
          <div className="ambient-orbs" />
          <div className="noise-overlay" />
          
          <Navbar />
          
          <main className="relative z-10 flex flex-col">
            <Hero />
            <TechTicker />
            <Experience />
            <Projects />
            <Skills />
            <Education />
          </main>

          <Footer />
        </div>
      )}
    </div>
  );
}