import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Zap, Trophy, BookOpen, Target, Flame, Medal, ArrowRight 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer 
} from 'recharts';
import { currentUser } from '../data/users';
import { progressData } from '../data/achievements';
import GlassCard from '../components/common/GlassCard';
import AnimatedCounter from '../components/common/AnimatedCounter';

export default function DashboardPage() {
  const user = currentUser;
  const weeklyData = progressData.weeklyProgress;
  const activities = progressData.activityTimeline.slice(0, 6);

  const stats = [
    { 
      label: 'Total XP', 
      value: user.xp, 
      suffix: ' XP', 
      icon: Zap, 
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' 
    },
    { 
      label: 'Current Level', 
      value: user.level, 
      icon: Trophy, 
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' 
    },
    { 
      label: 'Completed Modules', 
      value: user.completedModules, 
      icon: BookOpen, 
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' 
    },
    { 
      label: 'Active Challenges', 
      value: 2, // Mock 
      icon: Target, 
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' 
    },
    { 
      label: 'Learning Streak', 
      value: user.streak, 
      suffix: ' Days', 
      icon: Flame, 
      color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' 
    },
    { 
      label: 'Badges Earned', 
      value: user.badges.length, 
      icon: Medal, 
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' 
    },
  ];

  const quickActions = [
    {
      title: 'Continue Learning',
      desc: 'Resume "Scripting Game Mechanics" module',
      path: '/modules/mod_003',
      icon: BookOpen,
      iconColor: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20'
    },
    {
      title: 'Take Challenges',
      desc: 'Complete gamified missions to earn coins & XP',
      path: '/challenges',
      icon: Target,
      iconColor: 'bg-amber-500/15 text-amber-400 border-amber-500/20'
    },
    {
      title: 'Ask AI Virtual Mentor',
      desc: 'Debug scripts or learn Lua variables with AI support',
      path: '/mentor',
      icon: Zap,
      iconColor: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20'
    }
  ];

  const getActivityColor = (type) => {
    const colors = {
      module: 'bg-indigo-500',
      challenge: 'bg-amber-500',
      badge: 'bg-emerald-500',
      project: 'bg-cyan-500',
      streak: 'bg-orange-500'
    };
    return colors[type] || 'bg-slate-500';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 glass-card border border-white/5 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[30%] h-full bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
            Welcome back, {user.username}! 🎮
          </h2>
          <p className="text-slate-400 mt-1.5 text-sm md:text-base">
            You're making great progress. Level 13 is just <strong className="text-indigo-400 font-medium">650 XP</strong> away!
          </p>
        </div>
        <Link to="/modules/mod_003">
          <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 font-semibold text-sm text-white shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]">
            Resume Lesson <ArrowRight size={16} />
          </button>
        </Link>
      </motion.div>

      {/* Grid of Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div key={idx} variants={itemVariants}>
              <GlassCard hover={true} className="flex items-center gap-4 py-4 px-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border flex-shrink-0 ${stat.color}`}>
                  <Icon size={22} />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold tracking-wide uppercase">{stat.label}</div>
                  <div className="text-2xl font-bold text-white mt-1">
                    <AnimatedCounter value={stat.value} duration={1200} suffix={stat.suffix || ''} />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Progress Chart & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area Chart Card */}
        <div className="lg:col-span-2">
          <GlassCard className="h-full">
            <h3 className="text-lg font-bold text-white mb-4">Weekly Learning Progress</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                  <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0f172a', 
                      borderColor: 'rgba(255,255,255,0.08)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="hours" 
                    stroke="#6366F1" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#chartGradient)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Quick Actions Card */}
        <div className="lg:col-span-1">
          <GlassCard className="h-full flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((act, idx) => {
                  const Icon = act.icon;
                  return (
                    <Link key={idx} to={act.path} className="block">
                      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 hover:border-white/10 transition-all flex items-center justify-between cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${act.iconColor}`}>
                            <Icon size={16} />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">{act.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5 truncate max-w-[170px]">{act.desc}</div>
                          </div>
                        </div>
                        <ArrowRight size={14} className="text-slate-500 group-hover:text-white transition-colors" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Recent Activity */}
      <GlassCard>
        <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activities.map((act, idx) => (
            <div key={idx} className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-all">
              <div className="flex items-center gap-3 overflow-hidden">
                <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${getActivityColor(act.type)}`} />
                <span className="text-sm font-medium text-slate-300 truncate max-w-[280px]">{act.title}</span>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-xs text-slate-500">{act.date}</span>
                {act.xp > 0 && (
                  <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md">
                    +{act.xp} XP
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
