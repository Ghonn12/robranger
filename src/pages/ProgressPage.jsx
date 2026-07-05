import React from 'react';
import { 
  Zap, BookOpen, Clock, Flame, Award, Calendar, CheckCircle2, Lock 
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer 
} from 'recharts';
import { currentUser } from '../data/users';
import { progressData, achievements } from '../data/achievements';
import GlassCard from '../components/common/GlassCard';
import AnimatedCounter from '../components/common/AnimatedCounter';
import ProgressBar from '../components/common/ProgressBar';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import toast from 'react-hot-toast';

export default function ProgressPage() {
  const user = currentUser;
  const radarData = progressData.skillRadar;
  const monthlyData = progressData.monthlyXP;
  const timeline = progressData.activityTimeline;

  const stats = [
    { label: 'Total XP', value: user.xp, icon: Zap, color: 'text-indigo-400 bg-indigo-500/10' },
    { label: 'Modules Completed', value: '2/8', icon: BookOpen, color: 'text-cyan-400 bg-cyan-500/10' },
    { label: 'Learning Hours', value: user.totalLearningHours, icon: Clock, color: 'text-purple-400 bg-purple-500/10' },
    { label: 'Learning Streak', value: `${user.streak} Days`, icon: Flame, color: 'text-orange-400 bg-orange-500/10' },
  ];

  // Hardcode 14 day streak nodes
  const streakDays = [
    { day: 'S', active: true }, { day: 'M', active: true }, { day: 'T', active: true },
    { day: 'W', active: true }, { day: 'T', active: false }, { day: 'F', active: true },
    { day: 'S', active: true }, { day: 'S', active: true }, { day: 'M', active: true },
    { day: 'T', active: true }, { day: 'W', active: true }, { day: 'T', active: true },
    { day: 'F', active: true }, { day: 'S', active: true }
  ];

  const getActivityColor = (type) => {
    const colors = {
      module: 'bg-indigo-400',
      challenge: 'bg-amber-400',
      badge: 'bg-emerald-400',
      project: 'bg-cyan-400',
      streak: 'bg-orange-400'
    };
    return colors[type] || 'bg-slate-400';
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-white">Your Progress</h2>
        <p className="text-slate-400 text-sm mt-1.5">
          View your comprehensive skill charts, unlock status, certificates, and achievements.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((st, idx) => {
          const Icon = st.icon;
          return (
            <GlassCard key={idx} className="p-4 flex items-center gap-3.5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${st.color}`}>
                <Icon size={18} />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wide">{st.label}</div>
                <div className="text-lg font-bold text-white mt-0.5">
                  {typeof st.value === 'number' ? (
                    <AnimatedCounter value={st.value} duration={1200} />
                  ) : (
                    st.value
                  )}
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Recharts Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <GlassCard>
          <h3 className="text-base font-bold text-white mb-4">Skill Distribution</h3>
          <div className="h-64 flex justify-center items-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" radius="70%" data={radarData}>
                <PolarGrid stroke="rgba(255, 255, 255, 0.08)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <PolarRadiusAxis tick={false} axisLine={false} />
                <Radar
                  name="Skills"
                  dataKey="value"
                  stroke="#6366F1"
                  fill="#6366F1"
                  fillOpacity={0.25}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Bar Chart */}
        <GlassCard>
          <h3 className="text-base font-bold text-white mb-4">Monthly XP Earnings</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} />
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
                <Bar dataKey="xp" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Achievement Gallery */}
      <GlassCard>
        <h3 className="text-base font-bold text-white mb-4">Platform Achievements</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {achievements.map((ach) => (
            <div 
              key={ach.id} 
              className={`p-4 rounded-xl border text-center relative overflow-hidden transition-all ${
                ach.unlocked 
                  ? 'bg-white/5 border-white/10' 
                  : 'bg-white/[0.01] border-white/5 opacity-40'
              }`}
            >
              {!ach.unlocked && (
                <div className="absolute top-2 right-2 text-slate-500">
                  <Lock size={12} />
                </div>
              )}
              <div className="text-3xl mb-2">{ach.icon}</div>
              <h4 className="text-sm font-bold text-white truncate">{ach.name}</h4>
              <p className="text-[10px] text-slate-500 mt-1 leading-relaxed line-clamp-2">{ach.description}</p>
              {ach.unlocked ? (
                <div className="text-[9px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full inline-block mt-3 font-semibold">
                  Unlocked {ach.unlockedAt}
                </div>
              ) : (
                <div className="text-[9px] text-slate-500 bg-white/5 px-2 py-0.5 rounded-full inline-block mt-3 font-semibold">
                  +{ach.xp} XP Locked
                </div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Timeline and Side Items */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Timeline */}
        <div className="lg:col-span-2">
          <GlassCard className="h-full">
            <h3 className="text-base font-bold text-white mb-6">Activity History</h3>
            <div className="relative pl-6 border-l border-white/5 space-y-6">
              {timeline.map((act) => (
                <div key={act.id} className="relative">
                  {/* Indicator Dot */}
                  <span className={`w-3 h-3 rounded-full absolute -left-[30px] top-1 border-2 border-slate-950 ${getActivityColor(act.type)}`} />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">{act.title}</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">{act.date}</p>
                    </div>
                    {act.xp > 0 && (
                      <span className="text-[10px] font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-md self-start sm:self-center">
                        +{act.xp} XP
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Streak & Certificates */}
        <div className="lg:col-span-1 space-y-6">
          {/* Streak Track */}
          <GlassCard>
            <h3 className="text-base font-bold text-white mb-2">Streak Tracker</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-orange-500">{user.streak} Days</span>
              <span className="text-xs text-slate-400 font-semibold">Learning Streak 🔥</span>
            </div>
            <div className="grid grid-cols-7 gap-2.5 mt-6">
              {streakDays.map((d, idx) => (
                <div key={idx} className="text-center space-y-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border font-bold text-xs ${
                    d.active
                      ? 'bg-orange-500/20 border-orange-500/30 text-orange-400 shadow-md'
                      : 'bg-white/5 border-white/5 text-slate-600'
                  }`}>
                    🔥
                  </div>
                  <span className="text-[10px] font-bold text-slate-600">{d.day}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Certificates Card */}
          <GlassCard>
            <h3 className="text-base font-bold text-white mb-4">Official Certifications</h3>
            <div className="space-y-3.5">
              {user.certificates.map((cert) => (
                <div key={cert.id} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">{cert.name}</h4>
                    <div className="text-[10px] text-slate-500 mt-1 flex justify-between">
                      <span>Issued: {cert.issuedAt}</span>
                      <span>ID: {cert.credential}</span>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="w-full text-xs font-semibold py-1.5"
                    onClick={() => toast.success(`Downloading certificate PDF: "${cert.name}" (mock)`)}
                  >
                    Download Certificate
                  </Button>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
