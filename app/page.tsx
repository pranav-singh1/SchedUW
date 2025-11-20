"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Upload,
  Bell,
  FolderOpen,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  FileText,
  Zap,
  Shield,
  BarChart3,
  Sparkles
} from 'lucide-react';

const Navbar = ({ isScrolled }: { isScrolled: boolean }) => (
  <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
    isScrolled
      ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50 py-4'
      : 'bg-transparent py-6'
  }`}>
    <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#C5050C] to-[#ff4444] opacity-20 blur-xl"></div>
          <div className="relative w-10 h-10 bg-gradient-to-tr from-[#C5050C] to-[#ff4444] rounded-lg flex items-center justify-center">
            <BarChart3 size={20} className="text-white" strokeWidth={2.5} />
          </div>
        </div>
        <span className="font-semibold text-lg tracking-tight text-gray-900">
          Command Center
        </span>
      </div>

      <div className="hidden md:flex items-center gap-10">
        <a href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Features
        </a>
        <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Process
        </a>
        <Link
          href="/upload"
          className="group relative overflow-hidden bg-gray-900 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-all hover:bg-gray-800"
        >
          <span className="relative z-10 flex items-center gap-2">
            Get Started
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </span>
        </Link>
      </div>

      <button className="md:hidden text-gray-900">
        <Menu size={22} />
      </button>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-32 pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
    {/* Subtle gradient background */}
    <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-white"></div>

    {/* Noise texture overlay */}
    <div className="absolute inset-0 opacity-[0.015]" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
    }}></div>

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-medium text-gray-700 tracking-wide">
              For UW Madison Students
            </span>
          </div>

          <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-gray-900 leading-[1.05]">
            Your semester,
            <br />
            <span className="relative">
              <span className="relative z-10">organized</span>
              <div className="absolute bottom-2 left-0 w-full h-3 bg-gradient-to-r from-[#C5050C]/20 to-transparent -rotate-1"></div>
            </span>
          </h1>

          <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-lg font-light">
            Extract every deadline, exam, and assignment from your syllabi.
            Sync to calendar. Get SMS reminders. All automatic.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link
              href="/upload"
              className="group bg-gray-900 text-white px-7 py-3.5 rounded-lg font-medium transition-all hover:bg-gray-800 flex items-center justify-center gap-2 shadow-lg shadow-gray-900/10"
            >
              Upload Syllabi
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <button className="bg-white border border-gray-200 text-gray-900 px-7 py-3.5 rounded-lg font-medium transition-all hover:border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2">
              View Demo
            </button>
          </div>

          <div className="flex items-center gap-6 pt-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600" strokeWidth={2} />
              <span>Free forever</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600" strokeWidth={2} />
              <span>Canvas compatible</span>
            </div>
          </div>
        </div>

        {/* Refined hero visual */}
        <div className="relative">
          {/* Main card */}
          <div className="relative bg-white rounded-2xl border border-gray-200 shadow-2xl shadow-gray-900/10 overflow-hidden">
            {/* Window controls */}
            <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
              </div>
              <div className="flex-1 text-center">
                <span className="text-xs font-mono text-gray-400">dashboard.command</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 bg-gradient-to-br from-white to-gray-50">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="text-xs font-medium text-gray-500 mb-1.5">Next Deadline</div>
                  <div className="font-semibold text-gray-900 text-sm mb-2">CS 300 Project</div>
                  <div className="flex items-center gap-1.5 text-xs text-red-600">
                    <Clock size={12} />
                    <span className="font-medium">4 hours left</span>
                  </div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="text-xs font-medium text-gray-500 mb-1.5">This Week</div>
                  <div className="font-semibold text-gray-900 text-sm mb-2">Heavy Load</div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-gradient-to-r from-amber-500 to-red-500 h-full w-[85%]"></div>
                  </div>
                </div>
              </div>

              {/* Schedule list */}
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <div className="px-4 py-2.5 border-b border-gray-100 bg-gray-50">
                  <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">Schedule</span>
                </div>
                <div className="divide-y divide-gray-100">
                  {[
                    { code: 'MATH 340', title: 'Midterm Exam', time: 'Tue 2:00 PM', color: 'from-red-500 to-orange-500' },
                    { code: 'ECON 101', title: 'Weekly Quiz', time: 'Wed 11:59 PM', color: 'from-blue-500 to-cyan-500' },
                    { code: 'CS 300', title: 'P04 Due', time: 'Fri 5:00 PM', color: 'from-violet-500 to-purple-500' },
                  ].map((item, i) => (
                    <div key={i} className="px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors group">
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                        <span className="text-xs font-bold text-white">{item.code.split(' ')[0]}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 truncate">{item.title}</div>
                        <div className="text-xs text-gray-500 font-mono">{item.time}</div>
                      </div>
                      <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-400 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -top-4 -right-4 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-lg">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Sparkles size={16} className="text-emerald-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500 font-medium">Status</div>
                <div className="text-sm font-semibold text-gray-900">All synced</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FeatureCard = ({ icon: Icon, title, description, gradient }: {
  icon: any;
  title: string;
  description: string;
  gradient: string;
}) => (
  <div className="group relative bg-white border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all">
    <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-sm`}>
      <Icon size={20} className="text-white" strokeWidth={2} />
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const Features = () => (
  <section id="features" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          Everything you need to stay organized
        </h2>
        <p className="text-lg text-gray-600 font-light">
          Built specifically for the chaos of college coursework
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard
          icon={Calendar}
          title="Calendar Sync"
          description="Every assignment, exam, and office hour automatically added to your Google Calendar with smart reminders."
          gradient="from-blue-500 to-cyan-500"
        />
        <FeatureCard
          icon={FolderOpen}
          title="File Organization"
          description="Clean folder structure generated for each course. Materials automatically tagged and categorized."
          gradient="from-violet-500 to-purple-500"
        />
        <FeatureCard
          icon={Bell}
          title="SMS Notifications"
          description="Text alerts for critical deadlines. Configurable timing and priority levels."
          gradient="from-pink-500 to-rose-500"
        />
        <FeatureCard
          icon={AlertTriangle}
          title="Conflict Detection"
          description="Identifies when multiple deadlines cluster together. Get advance warning to plan accordingly."
          gradient="from-amber-500 to-orange-500"
        />
        <FeatureCard
          icon={Zap}
          title="Task Breakdown"
          description="Large projects split into actionable subtasks with intelligent timeline suggestions."
          gradient="from-emerald-500 to-teal-500"
        />
        <FeatureCard
          icon={Shield}
          title="Smart Parsing"
          description="AI extraction handles inconsistent formats. Finds deadlines buried in footnotes or appendices."
          gradient="from-indigo-500 to-blue-500"
        />
      </div>
    </div>
  </section>
);

const ProblemSection = () => (
  <section className="py-24 bg-gray-900 relative overflow-hidden">
    {/* Subtle grid pattern */}
    <div className="absolute inset-0 opacity-5" style={{
      backgroundImage: `
        linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
      `,
      backgroundSize: '40px 40px'
    }}></div>

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <div className="inline-block mb-8">
            <span className="text-xs font-semibold text-red-400 uppercase tracking-widest">
              The Problem
            </span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight tracking-tight">
            Every semester starts with administrative chaos
          </h2>

          <div className="space-y-6 mt-10">
            {[
              {
                title: "Format Inconsistency",
                desc: "One professor uses Canvas. Another emails PDFs. A third prints physical copies. No standard structure."
              },
              {
                title: "Hidden Requirements",
                desc: "Critical deadlines buried on page 18. Discussion posts mentioned once in passing. Easy to miss, impossible to track."
              },
              {
                title: "Manual Data Entry",
                desc: "Hours spent copying dates into calendars. Prone to errors. Time better spent on actual coursework."
              }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 group">
                <div className="flex-shrink-0 w-6 h-6 rounded-full border border-gray-700 bg-gray-800 flex items-center justify-center mt-0.5">
                  <X size={14} className="text-gray-500" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-700">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-gray-600"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-gray-600"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-gray-600"></div>
              </div>
              <span className="ml-auto text-xs font-mono text-gray-500">terminal</span>
            </div>

            <div className="space-y-3 font-mono text-xs text-gray-400">
              <p className="text-gray-300">$ parse_syllabi --all</p>
              <p className="text-red-400">ERROR: Inconsistent date format (CS300.pdf)</p>
              <p className="text-red-400">ERROR: Missing grading weights (MATH340.docx)</p>
              <p className="text-amber-400">WARN: Conflicting exam schedules detected</p>
              <p className="text-gray-500">Analyzing conflicts...</p>
              <p className="text-emerald-400">SOLUTION: Command Center enabled</p>

              <div className="mt-6 pt-4 border-t border-gray-700">
                <div className="flex justify-between text-gray-300 mb-3">
                  <span>Time saved per semester</span>
                  <span className="font-semibold">4.5 hours</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full w-[90%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section id="how-it-works" className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          Three steps to organization
        </h2>
        <p className="text-lg text-gray-600 font-light">
          From PDF chaos to structured calendar in under 60 seconds
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-12 relative">
        {/* Connecting line - only visible on desktop */}
        <div className="hidden md:block absolute top-16 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

        {[
          {
            num: "01",
            title: "Upload",
            desc: "Drag syllabi files or paste text. Supports PDF, DOCX, images, and plain text.",
            icon: FileText
          },
          {
            num: "02",
            title: "Extract",
            desc: "AI parses documents, identifies dates, weights, and requirements. Review for accuracy.",
            icon: Zap
          },
          {
            num: "03",
            title: "Sync",
            desc: "Calendar events created. Files organized. SMS reminders configured. All automatic.",
            icon: CheckCircle2
          }
        ].map((item, idx) => (
          <div key={idx} className="relative text-center group">
            <div className="relative inline-flex mb-6">
              <div className="w-14 h-14 bg-white border border-gray-200 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow relative z-10">
                <item.icon size={24} className="text-gray-900" strokeWidth={2} />
              </div>
              <div className="absolute -top-2 -right-2 w-10 h-10 bg-gray-100 rounded-lg -z-10"></div>
            </div>
            <div className="mb-6">
              <span className="text-5xl font-bold text-gray-100">{item.num}</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed max-w-xs mx-auto">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CTA = () => (
  <section className="py-24 bg-white relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50"></div>

    <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
      <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
        Ready to take control of your semester?
      </h2>
      <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto font-light">
        Join students who stopped manually organizing syllabi and started focusing on what matters.
      </p>

      <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
        <Link
          href="/upload"
          className="bg-gray-900 text-white px-8 py-4 rounded-lg font-medium transition-all hover:bg-gray-800 flex items-center justify-center gap-2 shadow-lg shadow-gray-900/10"
        >
          Get Started Free
        </Link>
        <button className="bg-white border border-gray-200 text-gray-900 px-8 py-4 rounded-lg font-medium transition-all hover:border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-2">
          View on GitHub
        </button>
      </div>

      <p className="text-sm text-gray-500">
        Open source. Privacy-focused. No tracking.
      </p>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white border-t border-gray-200">
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-tr from-[#C5050C] to-[#ff4444] rounded-lg flex items-center justify-center">
              <BarChart3 size={16} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="font-semibold text-gray-900">Command Center</span>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
            Built in Madison for students who want to focus on learning, not logistics.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">Product</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a></li>
            <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Integrations</a></li>
            <li><a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Changelog</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">Stack</h4>
          <ul className="space-y-3 text-sm text-gray-600">
            <li>Next.js / React</li>
            <li>Claude AI</li>
            <li>Google Cloud</li>
            <li>Twilio</li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Academic Command Center. MIT License.
        </p>
        <p className="text-xs text-gray-400 font-mono">On, Wisconsin</p>
      </div>
    </div>
  </footer>
);

// ChevronRight component
const ChevronRight = ({ size, className }: { size: number; className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18l6-6-6-6" />
  </svg>
);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="antialiased">
      <Navbar isScrolled={isScrolled} />
      <main>
        <Hero />
        <ProblemSection />
        <Features />
        <HowItWorks />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
