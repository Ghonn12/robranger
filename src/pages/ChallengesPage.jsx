import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lock, CheckCircle2, Clock, Trophy, Coins, Target, Star, CheckSquare, Square, Award
} from 'lucide-react';
import toast from 'react-hot-toast';
import { challenges as mockChallenges, missions as mockMissions } from '../data/challenges';
import GlassCard from '../components/common/GlassCard';
import Badge from '../components/common/Badge';
import ProgressBar from '../components/common/ProgressBar';
import Button from '../components/common/Button';

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState(mockChallenges);
  const [missions, setMissions] = useState(mockMissions);
  const [celebrateId, setCelebrateId] = useState(null);

  const getDifficultyBadge = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'success';
      case 'medium':
        return 'warning';
      case 'hard':
        return 'danger';
      default:
        return 'default';
    }
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'success';
      case 'in-progress':
        return 'warning';
      case 'locked':
        return 'default';
      default:
        return 'default';
    }
  };

  const handleStartChallenge = (id, title) => {
    setChallenges((prev) => 
      prev.map((c) => (c.id === id ? { ...c, status: 'in-progress', progress: 0 } : c))
    );
    toast.success(`Started challenge: "${title}"! Good luck! 🎯`);
  };

  const handleCompleteChallenge = (id, title, xp, coins) => {
    // Set completed status
    setChallenges((prev) => 
      prev.map((c) => (c.id === id ? { ...c, status: 'completed', progress: 100, completedAt: 'Today' } : c))
    );

    // Trigger celebration particles
    setCelebrateId(id);
    toast.success(`Challenge completed! +${xp} XP & +${coins} Coins! 🏆🎉`);
    
    // Clear celebration
    setTimeout(() => {
      setCelebrateId(null);
    }, 3000);
  };

  // Find active mission
  const activeMission = missions.find((m) => m.status === 'in-progress') || missions[1];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-white">Challenges & Missions</h2>
        <p className="text-slate-400 text-sm mt-1.5">
          Level up your Lua scripting skills by completing gamified challenges and earning badges.
        </p>
      </div>

      {/* ================= ACTIVE MISSION BLOCK ================= */}
      {activeMission && (
        <GlassCard className="relative border-indigo-500/20 shadow-xl overflow-hidden">
          <div className="absolute top-0 right-0 w-[40%] h-full bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />
          <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
            <div className="space-y-4 flex-grow w-full">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-400 uppercase tracking-wider">
                  Active Mission
                </span>
                <span className="text-slate-500 text-xs font-semibold">Weekly Objective</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{activeMission.title}</h3>
                <p className="text-slate-400 text-sm mt-1">{activeMission.description}</p>
              </div>

              {/* Tasks List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {activeMission.tasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
                    {task.completed ? (
                      <CheckSquare className="text-indigo-400 flex-shrink-0" size={18} />
                    ) : (
                      <Square className="text-slate-600 flex-shrink-0" size={18} />
                    )}
                    <span className={`text-sm ${task.completed ? 'text-slate-300 line-through' : 'text-slate-200'}`}>
                      {task.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission Rewards Sidecard */}
            <div className="w-full lg:w-80 bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex flex-col justify-between h-full">
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mission Rewards</h4>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                    <span className="text-xs font-medium text-slate-400 flex items-center gap-2">
                      <Star size={14} className="text-amber-400" /> Experience Points
                    </span>
                    <span className="text-sm font-bold text-amber-400">+{activeMission.xpReward} XP</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                    <span className="text-xs font-medium text-slate-400 flex items-center gap-2">
                      <Coins size={14} className="text-yellow-400" /> Roblox Coins
                    </span>
                    <span className="text-sm font-bold text-yellow-400">+{activeMission.coinReward} Coins</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                    <span className="text-xs font-medium text-slate-400 flex items-center gap-2">
                      <Award size={14} className="text-indigo-400" /> Special Badge
                    </span>
                    <span className="text-xs font-bold text-indigo-400">{activeMission.badgeReward}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-500">Completion</span>
                  <span className="text-slate-300">{activeMission.progress}%</span>
                </div>
                <ProgressBar value={activeMission.progress} size="sm" />
              </div>
            </div>
          </div>
        </GlassCard>
      )}

      {/* ================= CHALLENGES GRID ================= */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Daily Coding Challenges</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {challenges.map((c) => {
            const isCompleted = c.status === 'completed';
            const isInProgress = c.status === 'in-progress';
            const isLocked = c.status === 'locked';
            const isCelebrating = celebrateId === c.id;

            return (
              <GlassCard 
                key={c.id} 
                className={`relative flex flex-col justify-between h-full border-t-2 transition-all ${
                  isCelebrating ? 'glow-primary scale-[1.01]' : ''
                } ${
                  isCompleted 
                    ? 'border-t-emerald-500/40 bg-emerald-500/[0.01]' 
                    : isInProgress 
                      ? 'border-t-amber-500/40 bg-amber-500/[0.01]' 
                      : 'border-t-slate-800'
                }`}
              >
                {/* Particle Emitter */}
                {isCelebrating && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-20">
                    {[...Array(20)].map((_, i) => {
                      const color = ['bg-indigo-400', 'bg-cyan-400', 'bg-amber-400', 'bg-emerald-400'][i % 4];
                      return (
                        <motion.div
                          key={i}
                          initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
                          animate={{ 
                            scale: [0, 1.2, 0],
                            opacity: [1, 1, 0],
                            x: (Math.random() - 0.5) * 300,
                            y: (Math.random() - 0.5) * 200,
                            rotate: Math.random() * 360
                          }}
                          transition={{ duration: 1.5 + Math.random(), ease: 'easeOut' }}
                          className={`w-3.5 h-3.5 rounded-full absolute ${color}`}
                        />
                      );
                    })}
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-start gap-4">
                    <Badge variant={getDifficultyBadge(c.difficulty)}>
                      {c.difficulty}
                    </Badge>
                    <Badge variant={getStatusBadge(c.status)}>
                      {c.status}
                    </Badge>
                  </div>

                  <h4 className="text-base font-bold text-white mt-4">{c.title}</h4>
                  <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">{c.description}</p>

                  {/* Rewards & Limits */}
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 mt-4">
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} /> {c.timeLimit}
                    </span>
                    <span className="text-indigo-400 flex items-center gap-1">
                      <Star size={12} /> +{c.xpReward} XP
                    </span>
                    <span className="text-yellow-400 flex items-center gap-1">
                      <Coins size={12} /> +{c.coinReward} Coins
                    </span>
                  </div>
                </div>

                {/* Progress bar and start trigger */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between gap-4">
                  <div className="flex-grow">
                    {isInProgress && c.progress !== undefined && (
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-bold text-slate-500">
                          <span>Progress</span>
                          <span>{c.progress}%</span>
                        </div>
                        <ProgressBar value={c.progress} size="sm" />
                      </div>
                    )}
                    {isCompleted && (
                      <div className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md inline-block">
                        Completed {c.completedAt} ✓
                      </div>
                    )}
                  </div>

                  {!isCompleted && !isLocked && (
                    <Button 
                      size="sm"
                      variant={isInProgress ? 'primary' : 'secondary'}
                      onClick={() => 
                        isInProgress 
                          ? handleCompleteChallenge(c.id, c.title, c.xpReward, c.coinReward)
                          : handleStartChallenge(c.id, c.title)
                      }
                    >
                      {isInProgress ? 'Claim XP' : 'Start'}
                    </Button>
                  )}
                  {isLocked && (
                    <div className="p-2 bg-white/5 border border-white/5 rounded-lg text-slate-600">
                      <Lock size={14} />
                    </div>
                  )}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
