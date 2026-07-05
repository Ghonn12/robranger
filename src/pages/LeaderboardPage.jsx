import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Star, Flame, Zap } from 'lucide-react';
import { leaderboardUsers } from '../data/users';
import GlassCard from '../components/common/GlassCard';
import Avatar from '../components/common/Avatar';

export default function LeaderboardPage() {
  const users = leaderboardUsers;

  // Podium nodes arranged 2nd, 1st, 3rd
  const topThree = [
    { ...users[1], columnBg: 'bg-slate-400/10 border-slate-400/20 text-slate-300', height: 'h-36', medal: '🥈', width: 'w-24' },
    { ...users[0], columnBg: 'bg-amber-500/15 border-amber-500/30 text-amber-400', height: 'h-48', medal: '👑', width: 'w-28' },
    { ...users[2], columnBg: 'bg-amber-700/10 border-amber-700/20 text-amber-600', height: 'h-28', medal: '🥉', width: 'w-24' }
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-white">Leaderboard</h2>
        <p className="text-slate-400 text-sm mt-1.5">
          See where you stand among the top Roblox programmers in the global RobRangers academy.
        </p>
      </div>

      {/* ================= PODIUM ================= */}
      <div className="flex items-end justify-center gap-4 md:gap-8 pt-8 max-w-lg mx-auto border-b border-white/5 pb-6">
        {topThree.map((user, idx) => (
          <div key={user.id} className="flex flex-col items-center text-center">
            {/* User details above column */}
            <div className="mb-3 space-y-1">
              <span className="text-2xl block">{user.medal}</span>
              <Avatar name={user.username} size={idx === 1 ? 'lg' : 'md'} className="mx-auto" />
              <div className={`text-xs font-bold truncate max-w-[80px] md:max-w-[120px] mt-1.5 ${
                idx === 1 ? 'text-amber-400' : 'text-slate-200'
              }`}>
                {user.username}
              </div>
              <div className="text-[10px] text-slate-500 font-semibold">{user.xp.toLocaleString()} XP</div>
            </div>

            {/* Column base */}
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: idx === 1 ? 160 : idx === 0 ? 120 : 96 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: idx * 0.15 }}
              className={`rounded-t-2xl flex flex-col justify-end p-4 border-t border-x ${user.columnBg} ${user.width}`}
            >
              <span className="text-lg font-black">{user.rank === 1 ? '#1' : user.rank === 2 ? '#2' : '#3'}</span>
              <span className="text-[9px] font-bold tracking-wider uppercase opacity-65 mt-0.5">Level {user.level}</span>
            </motion.div>
          </div>
        ))}
      </div>

      {/* ================= TABLE ================= */}
      <GlassCard className="overflow-hidden" padding="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/8 text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-white/[0.01]">
                <th className="py-4 px-6 text-center w-16">Rank</th>
                <th className="py-4 px-6">Developer</th>
                <th className="py-4 px-6">Level</th>
                <th className="py-4 px-6">Streak</th>
                <th className="py-4 px-6">Missions Done</th>
                <th className="py-4 px-6 text-right">Total XP</th>
              </tr>
            </thead>
            <tbody>
              {users.map((row) => {
                const isCurrentUser = row.id === 'usr_001';
                return (
                  <tr 
                    key={row.id}
                    className={`border-b border-white/5 transition-colors ${
                      isCurrentUser 
                        ? 'bg-indigo-500/[0.08] text-white border-l-2 border-l-indigo-500' 
                        : 'hover:bg-white/[0.02] text-slate-300'
                    }`}
                  >
                    {/* Rank */}
                    <td className="py-4 px-6 text-center font-bold text-sm">
                      {row.rank === 1 ? (
                        <span className="text-amber-400 flex items-center justify-center gap-1">🥇</span>
                      ) : row.rank === 2 ? (
                        <span className="text-slate-300 flex items-center justify-center gap-1">🥈</span>
                      ) : row.rank === 3 ? (
                        <span className="text-amber-600 flex items-center justify-center gap-1">🥉</span>
                      ) : (
                        <span className="text-slate-500 font-medium">#{row.rank}</span>
                      )}
                    </td>

                    {/* Developer profile */}
                    <td className="py-4 px-6 flex items-center gap-3">
                      <Avatar name={row.username} size="sm" />
                      <div>
                        <span className="font-semibold text-sm">{row.username}</span>
                        {isCurrentUser && (
                          <span className="ml-2 px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 text-[9px] font-bold tracking-wider uppercase">
                            You
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Level */}
                    <td className="py-4 px-6">
                      <span className="text-xs font-bold bg-white/5 border border-white/5 px-2 py-0.5 rounded-lg text-indigo-300">
                        Lvl {row.level}
                      </span>
                    </td>

                    {/* Streak */}
                    <td className="py-4 px-6">
                      <span className="text-xs font-semibold text-orange-400 flex items-center gap-1">
                        <Flame size={12} fill="currentColor" /> {row.streak} Days
                      </span>
                    </td>

                    {/* Challenges completed */}
                    <td className="py-4 px-6 text-xs font-medium text-slate-500">
                      {row.completedChallenges} Challenges
                    </td>

                    {/* Total XP */}
                    <td className="py-4 px-6 text-right font-bold text-sm text-white">
                      {row.xp.toLocaleString()} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
