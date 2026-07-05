import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, ChevronDown, ChevronRight, Star, Heart, MessageSquare } from 'lucide-react';
import { FaGoogle, FaDiscord, FaGithub, FaTwitter } from 'react-icons/fa';
import Button from '../components/common/Button';
import GlassCard from '../components/common/GlassCard';
import Badge from '../components/common/Badge';

export default function LandingPage() {
  const [faqOpenIndex, setFaqOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setFaqOpenIndex(faqOpenIndex === index ? null : index);
  };

  const features = [
    {
      icon: '🤖',
      title: 'AI Virtual Mentor',
      description: 'Get personalized help from our AI mentor that understands your code and learning pace in real-time.',
    },
    {
      icon: '📚',
      title: 'Interactive Modules',
      description: 'Learn through hands-on coding exercises, video tutorials, and industry standard Roblox projects.',
    },
    {
      icon: '🎮',
      title: 'Gamified Challenges',
      description: 'Complete missions, earn XP, unlock legendary achievements, and compete on global leaderboards.',
    },
    {
      icon: '🚀',
      title: 'Project Showcase',
      description: 'Build and showcase real Roblox games. Share with the community and get valuable feedback.',
    },
    {
      icon: '🧠',
      title: 'Adaptive Learning',
      description: 'Our AI tracks your progress and adapts to your skill level, recommending the best modules for you.',
    },
    {
      icon: '🏆',
      title: 'Community & Ranking',
      description: 'Join thousands of learners, collaborate on multiplayer projects, and climb the ranks together.',
    },
  ];

  const archNodes = [
    { icon: '👤', title: 'Student', color: 'border-indigo-500/20 text-indigo-400' },
    { icon: '🌐', title: 'RobRangers Hub', color: 'border-purple-500/20 text-purple-400' },
    { icon: '⚛️', title: 'React Frontend', color: 'border-cyan-500/20 text-cyan-400' },
    { icon: '🔧', title: 'Backend API', color: 'border-amber-500/20 text-amber-400' },
    { icon: '🗄️', title: 'Database Store', color: 'border-emerald-500/20 text-emerald-400' },
    { icon: '🎮', title: 'Roblox Studio', color: 'border-rose-500/20 text-rose-400' },
    { icon: '🤖', title: 'AI Virtual Mentor', color: 'border-indigo-500/20 text-indigo-400' },
    { icon: '🧠', title: 'Adaptive Learning', color: 'border-purple-500/20 text-purple-400' },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Roblox Game Creator',
      quote: 'RobRangers transformed my coding journey. The AI mentor is like having a developer friend sitting next to me 24/7! I built my first multiplayer lobby in a week.',
      stars: 5,
      initials: 'SC',
      bg: 'bg-indigo-500/20 text-indigo-300',
    },
    {
      name: 'Marcus Johnson',
      role: 'High School Student',
      quote: 'The gamified missions make Lua coding feel like playing an RPG. Getting XP and climbing the leaderboard keeps me coming back every single day.',
      stars: 5,
      initials: 'MJ',
      bg: 'bg-purple-500/20 text-purple-300',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Indie Game Designer',
      quote: 'The project showcase section helped me share my obby game. Getting downloads and downloads feedback from community members was incredibly motivating!',
      stars: 5,
      initials: 'ER',
      bg: 'bg-cyan-500/20 text-cyan-300',
    },
  ];

  const faqs = [
    {
      q: 'What is RobRangers?',
      a: 'RobRangers is an interactive, gamified educational platform built to teach children and teenagers Roblox development and Lua scripting through video courses, coding quizzes, and advanced AI mentorship.',
    },
    {
      q: 'Do I need prior coding experience?',
      a: 'No experience needed! We start from absolute scratch with "Introduction to Lua" and step-by-step guidance on setting up Roblox Studio, gradually leading you to advanced scripting and networking topics.',
    },
    {
      q: 'Is RobRangers free?',
      a: 'Yes, our core courses, basic challenges, and community features are 100% free. We also offer a premium subscription for unlimited AI Mentor access and custom certificates.',
    },
    {
      q: 'How does the AI Mentor work?',
      a: 'The AI Mentor acts as your virtual Roblox developer copilot. You can ask it to explain complicated scripts, debug error messages from your Roblox console, or teach you OOP scripting.',
    },
    {
      q: 'Can I access it on tablet or mobile?',
      a: 'Absolutely. The entire RobRangers interface is fully responsive. You can read notes, chat with the AI Mentor, and track your statistics on any tablet or mobile device.',
    },
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const staggerItem = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <div className="pb-16 pt-8">
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-6 grid-bg">
        {/* Floating 3D Cubes simulation */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [12, 45, 12] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 left-[10%] w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 rotate-12 backdrop-blur-3xl pointer-events-none hidden md:block"
        />
        <motion.div
          animate={{ y: [0, 25, 0], rotate: [45, 15, 45] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-16 left-[15%] w-24 h-24 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 rotate-45 backdrop-blur-3xl pointer-events-none hidden md:block"
        />
        <motion.div
          animate={{ y: [0, -30, 0], rotate: [30, 75, 30] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-24 right-[10%] w-20 h-20 rounded-2xl bg-purple-500/10 border border-purple-500/20 rotate-[30deg] backdrop-blur-3xl pointer-events-none hidden md:block"
        />
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [15, 45, 15] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 right-[15%] w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 rotate-[15deg] backdrop-blur-3xl pointer-events-none hidden md:block"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto z-10"
        >
          <motion.div variants={staggerItem} className="inline-flex mb-6">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center gap-1.5 animate-pulse">
              🚀 The Future of Roblox Education
            </span>
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight"
          >
            Master Roblox Scripting <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              with AI-Powered Learning
            </span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Learn Lua scripting, build multiplayer experiences, earn epic rewards, and code with an AI Virtual Mentor customized for Roblox Studio.
          </motion.p>

          <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/register">
              <Button size="lg" className="w-56 shadow-lg shadow-indigo-500/25">
                Start Learning Free
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" size="lg" className="w-56 gap-2 flex items-center justify-center">
                <Play size={18} fill="currentColor" /> Watch Video Demo
              </Button>
            </Link>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            variants={staggerItem}
            className="grid grid-cols-3 gap-6 max-w-xl mx-auto mt-20 pt-8 border-t border-white/5"
          >
            <div>
              <div className="text-2xl md:text-4xl font-extrabold text-white">10,000+</div>
              <div className="text-xs md:text-sm text-slate-500 font-medium mt-1">Students</div>
            </div>
            <div>
              <div className="text-2xl md:text-4xl font-extrabold text-white">500+</div>
              <div className="text-xs md:text-sm text-slate-500 font-medium mt-1">Modules & Quizzes</div>
            </div>
            <div>
              <div className="text-2xl md:text-4xl font-extrabold text-white">98%</div>
              <div className="text-xs md:text-sm text-slate-500 font-medium mt-1">Satisfaction</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24 scroll-mt-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Unleash Your Game Developer Potential
          </h2>
          <p className="text-slate-400 mt-4">
            Everything you need to go from complete beginner to building immersive games in Roblox.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <GlassCard key={idx} hover={true} className="flex flex-col h-full">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl mb-6">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feat.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-grow">{feat.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ================= ARCHITECTURE SECTION ================= */}
      <section id="architecture" className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5 scroll-mt-16">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Platform Architecture
          </h2>
          <p className="text-slate-400 mt-4">
            An adaptive feedback loop that integrates user input with AI recommendations and Roblox Studio output.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 max-w-md mx-auto">
          {archNodes.map((node, idx) => (
            <React.Fragment key={idx}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`w-full py-4 px-6 rounded-2xl bg-white/5 border text-center flex items-center justify-center gap-3 font-semibold text-lg ${node.color}`}
              >
                <span>{node.icon}</span>
                <span>{node.title}</span>
              </motion.div>
              {idx < archNodes.length - 1 && (
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: 28 }}
                  viewport={{ once: true }}
                  className="w-0.5 bg-gradient-to-b from-indigo-500/50 to-purple-500/50 flex items-center justify-center"
                >
                  <ChevronDown className="text-indigo-400 scale-125 translate-y-3" size={16} />
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS SECTION ================= */}
      <section id="testimonials" className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5 scroll-mt-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Loved by Budding Developers
          </h2>
          <p className="text-slate-400 mt-4">
            Hear from students who have turned their coding blueprints into actual playable Roblox experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <GlassCard key={idx} className="flex flex-col justify-between h-full relative">
              <div>
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(test.stars)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm italic leading-relaxed mb-6">"{test.quote}"</p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${test.bg}`}>
                  {test.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{test.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">{test.role}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-24 border-t border-white/5 scroll-mt-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 mt-4">Have questions? We've got you covered.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = faqOpenIndex === idx;
            return (
              <GlassCard
                key={idx}
                className="cursor-pointer transition-colors hover:bg-white/8 overflow-hidden"
                onClick={() => toggleFaq(idx)}
                padding="p-0"
              >
                <div className="flex items-center justify-between p-6">
                  <h3 className="font-bold text-white text-base md:text-lg">{faq.q}</h3>
                  <button className="text-slate-400 p-1 bg-white/5 rounded-lg border border-white/5">
                    {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </button>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-white/5"
                    >
                      <div className="p-6 text-sm text-slate-400 leading-relaxed bg-white/[0.01]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="max-w-7xl mx-auto px-6 border-t border-white/5 mt-20 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link to="/" className="text-2xl font-bold flex items-center gap-2 mb-4">
              <span className="text-white">Rob</span>
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Rangers</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Educating the next generation of Roblox developer and metaverse architects.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors border border-white/5">
                <FaDiscord size={18} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors border border-white/5">
                <FaGithub size={18} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors border border-white/5">
                <FaTwitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm tracking-wider uppercase mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/modules" className="hover:text-white transition-colors">Courses & Modules</Link></li>
              <li><Link to="/challenges" className="hover:text-white transition-colors">Coding Challenges</Link></li>
              <li><Link to="/mentor" className="hover:text-white transition-colors">AI Virtual Mentor</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Showcase Hub</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm tracking-wider uppercase mb-4">Resources</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lua Script Library</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Roblox Studio Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm tracking-wider uppercase mb-4">Legal</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Parent Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>&copy; {new Date().getFullYear()} RobRangers. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Use</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
