/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Zap, 
  Shield, 
  MessageSquare, 
  LayoutDashboard, 
  Users, 
  Settings,
  Menu,
  X,
  Send
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-6 px-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200/50">
            <Cpu className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">Flow Mind</span>
        </div>
        
        <div className="hidden md:flex items-center bg-white/70 backdrop-blur-xl border border-white/20 rounded-full px-2 py-1.5 shadow-xl shadow-slate-200/40">
          <a href="#" className="px-6 py-2 text-sm font-semibold text-slate-900 bg-white rounded-full shadow-sm">Home</a>
          <a href="#features" className="px-6 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors">Platform</a>
          <a href="#solutions" className="px-6 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors">Solutions</a>
          <a href="#resources" className="px-6 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors">Resources</a>
          <a href="#pricing" className="px-6 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors">Pricing</a>
        </div>

        <div className="hidden md:block">
          <button className="bg-white text-slate-900 border border-slate-100 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-slate-50 transition-all shadow-sm">
            Get Started
          </button>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-slate-600">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="md:hidden absolute top-20 left-4 right-4 bg-white/90 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl border border-white/20 flex flex-col gap-4"
          >
            <a href="#" className="text-lg font-bold text-slate-900">Home</a>
            <a href="#features" className="text-lg font-bold text-slate-500">Platform</a>
            <a href="#solutions" className="text-lg font-bold text-slate-500">Solutions</a>
            <a href="#pricing" className="text-lg font-bold text-slate-500">Pricing</a>
            <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold mt-4">
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-40 pb-24 px-4 overflow-hidden">
      {/* Subtle Mesh Background */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-200 blur-[120px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            scale: [1.1, 1, 1.1],
            x: [0, -50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-200 blur-[120px] rounded-full" 
        />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h2 
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-[11px] font-bold uppercase text-blue-600 mb-8"
          >
            The Future of Work
          </motion.h2>
          <h1 className="text-7xl md:text-[120px] font-bold text-slate-900 leading-[0.85] mb-10 tracking-[-0.04em] uppercase">
            Automate with <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">Intelligence</span>
          </h1>
          <p className="text-[16px] text-slate-500 mb-14 max-w-2xl mx-auto leading-relaxed font-medium">
            Flow Mind transforms your complex business processes into seamless AI-driven automations. Scale faster, reduce errors, and empower your team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="w-full sm:w-auto bg-slate-900 text-white px-12 py-5 rounded-full font-bold text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-2xl shadow-slate-300">
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-12 py-5 rounded-full font-bold text-sm hover:bg-slate-50 transition-all">
              Watch Demo
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const WorkflowSection = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-white">
      {/* Moving Background Colors */}
      <div className="absolute inset-0 z-0 opacity-40">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 100, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-400/30 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            x: [0, -100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-400/30 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            x: [0, 50, 0],
            y: [0, 100, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-yellow-400/20 blur-[120px] rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-slate-100 backdrop-blur-sm mb-8 shadow-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">from simple tasks to enterprise orchestration</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tight leading-tight">
              Turn workflows into smart AI <br className="hidden md:block" /> automations
            </h2>
            <p className="text-[14px] text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10">
              Boost productivity with fast, accurate AI automation that simplifies operations, scales effortlessly, empowers teams, and handles heavy work for you.
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-blue-200">
              Get Started
            </button>
          </motion.div>
        </div>

        {/* iPad Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="relative max-w-6xl mx-auto"
        >
          <div className="bg-slate-900 p-3 rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[1px] border-slate-800">
            <div className="bg-slate-800 p-1 rounded-[3.2rem]">
              <div className="bg-white rounded-[2.8rem] overflow-hidden aspect-[16/10] flex shadow-inner">
                {/* Sidebar */}
                <div className="w-64 bg-slate-50/50 border-r border-slate-100 p-8 hidden lg:flex flex-col gap-6 overflow-y-auto">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                      <Cpu className="text-white w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-sm tracking-tight leading-none">FlowMind AI</span>
                      <span className="text-[10px] text-slate-400">voice automation</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-2 mb-2">Main</p>
                    <SidebarItem icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" active />
                    <SidebarItem icon={<Zap className="w-4 h-4" />} label="Actions" />
                    <SidebarItem icon={<MessageSquare className="w-4 h-4" />} label="Integrations" />
                    <SidebarItem icon={<Users className="w-4 h-4" />} label="Team Workspace" />
                    <SidebarItem icon={<Settings className="w-4 h-4" />} label="Analytics" />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center ml-2 mb-2">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">AI Tools</p>
                      <Menu className="w-3 h-3 text-slate-300" />
                    </div>
                    <SidebarItem icon={<MessageSquare className="w-4 h-4" />} label="Voice Commands" />
                    <SidebarItem icon={<LayoutDashboard className="w-4 h-4" />} label="Smart Templates" />
                    <SidebarItem icon={<Zap className="w-4 h-4" />} label="Auto Reports" />
                    <SidebarItem icon={<CheckCircle2 className="w-4 h-4" />} label="Task Planner" />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center ml-2 mb-2">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Folders</p>
                      <Menu className="w-3 h-3 text-slate-300" />
                    </div>
                    <SidebarItem icon={<Shield className="w-4 h-4" />} label="Marketing Automation" />
                  </div>
                </div>
                
                {/* Main Content */}
                <div className="flex-1 p-10 flex flex-col bg-gradient-to-b from-white to-slate-50/30 relative">
                  <div className="flex justify-between items-center mb-12">
                    <h3 className="text-slate-400 text-[11px] font-bold uppercase tracking-[0.2em] flex-1 text-center">AI Assistant</h3>
                    <div className="w-10 h-10 rounded-full border-2 border-white shadow-md overflow-hidden absolute right-10 top-10">
                      <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center justify-center text-center">
                    <div className="relative mb-8">
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.1, 1],
                          rotate: [0, 360],
                          filter: ["blur(8px)", "blur(12px)", "blur(8px)"]
                        }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-400 via-purple-500 to-pink-400 opacity-60 absolute inset-0"
                      />
                      <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-500 via-purple-600 to-pink-500 relative z-10 shadow-2xl flex items-center justify-center overflow-hidden border-4 border-white/20">
                        <div className="absolute inset-0 bg-white/10 backdrop-blur-[4px]" />
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-white/40 to-transparent relative z-20" />
                      </div>
                    </div>
                    
                    <h4 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">Good Morning, Alexa</h4>
                    <p className="text-slate-500 text-sm mb-2 font-medium">Let's simplify your workflow today.</p>
                    <p className="text-slate-400 text-[10px] max-w-xs mx-auto mb-10 leading-relaxed">
                      Your voice-powered automation hub plan, create, and execute smarter with AI.
                    </p>
                    
                    <div className="w-full max-w-2xl bg-white border border-slate-100 rounded-[2.5rem] p-6 text-left shadow-2xl shadow-slate-200/50">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-4 ml-2">Ask anything...</p>
                      <div className="h-16 bg-slate-50 rounded-2xl border border-slate-100 flex items-center px-6 justify-between group focus-within:border-blue-200 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="flex gap-1.5">
                            <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center">
                              <div className="w-2 h-2 bg-slate-400 rounded-full" />
                            </div>
                            <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center">
                              <div className="w-2.5 h-1 bg-slate-400 rounded-full" />
                            </div>
                          </div>
                          <div className="w-[1px] h-6 bg-slate-200 mx-1" />
                          <div className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                            <span className="text-sm text-slate-400 font-medium">Data Source</span>
                          </div>
                        </div>
                        <div className="w-12 h-12 bg-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-200 group-hover:scale-105 transition-transform cursor-pointer">
                          <ArrowRight className="text-white w-6 h-6 rotate-[-45deg]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SidebarItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <div className={`flex items-center gap-3 p-3 rounded-2xl transition-all cursor-pointer ${active ? 'bg-white shadow-sm text-blue-600 border border-slate-100' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100/50'}`}>
    <div className={active ? 'text-blue-600' : 'text-slate-400'}>
      {icon}
    </div>
    <span className="text-xs font-bold">{label}</span>
  </div>
);

const ValueProps = () => {
  const props = [
    {
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      title: "Lightning Fast Setup",
      description: "Deploy complex AI agents in minutes, not months. Our low-code interface makes automation accessible to everyone."
    },
    {
      icon: <Shield className="w-6 h-6 text-purple-600" />,
      title: "Enterprise Security",
      description: "Your data is encrypted and isolated. We comply with global standards to ensure your business logic stays private."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-600" />,
      title: "99.9% Accuracy",
      description: "Our proprietary models are fine-tuned for business accuracy, reducing manual oversight by up to 85%."
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          {props.map((prop, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {prop.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{prop.title}</h3>
              <p className="text-slate-600 leading-relaxed">{prop.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-blue-600 mb-4">Trusted by Leaders</h2>
              <h3 className="text-4xl font-bold text-slate-900 mb-8 leading-tight">
                "Flow Mind has completely redefined how our operations team works. We've saved over 2,000 hours this quarter alone."
              </h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img src="https://picsum.photos/seed/ceo/100/100" alt="CEO" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Sarah Jenkins</p>
                  <p className="text-slate-500 text-sm">COO at TechFlow Global</p>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] overflow-hidden shadow-2xl"
            >
              <img 
                src="https://picsum.photos/seed/workspace/800/600" 
                alt="Workspace" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4 mb-2">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/50/50`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-900">500+ Teams</span>
              </div>
              <p className="text-xs text-slate-500">Joined this week</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-blue-400 mb-4">Get in Touch</h2>
          <h3 className="text-4xl font-bold mb-6">Ready to transform your workflow?</h3>
          <p className="text-slate-400">Fill out the form below and our AI strategy team will reach out within 24 hours.</p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-[2.5rem] p-8 md:p-12 border border-white/10">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <h4 className="text-2xl font-bold mb-2">Message Sent!</h4>
              <p className="text-slate-400">Thank you for reaching out. We'll be in touch soon.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="John Doe"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                <input 
                  required
                  type="email" 
                  placeholder="john@example.com"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Company</label>
                <input 
                  type="text" 
                  placeholder="Your Company Inc."
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Message</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Tell us about your workflow challenges..."
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-all resize-none"
                />
              </div>
              <div className="md:col-span-2">
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/20"
                >
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center">
            <Cpu className="text-white w-4 h-4" />
          </div>
          <span className="font-bold text-sm">Flow Mind AI</span>
        </div>
        
        <div className="flex gap-8 text-sm text-slate-500">
          <a href="#" className="hover:text-blue-600">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600">Terms of Service</a>
          <a href="#" className="hover:text-blue-600">Cookie Policy</a>
        </div>

        <p className="text-sm text-slate-400">
          © 2026 Flow Mind AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-600">
      <Navbar />
      <main>
        <Hero />
        <WorkflowSection />
        <ValueProps />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
