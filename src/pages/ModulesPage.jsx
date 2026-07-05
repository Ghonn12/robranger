import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Award } from 'lucide-react';
import { modules } from '../data/modules';
import GlassCard from '../components/common/GlassCard';
import Badge from '../components/common/Badge';
import ProgressBar from '../components/common/ProgressBar';
import Button from '../components/common/Button';

export default function ModulesPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredModules = activeFilter === 'All'
    ? modules
    : modules.filter(m => m.difficulty.toLowerCase() === activeFilter.toLowerCase());

  const getDifficultyBadge = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'success';
      case 'intermediate':
        return 'warning';
      case 'advanced':
        return 'danger';
      default:
        return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-white">Learning Modules</h2>
        <p className="text-slate-400 text-sm mt-1.5">
          Step-by-step game development courses built to master Lua programming and Roblox Studio.
        </p>
      </div>

      {/* Horizontal Tabs */}
      <div className="flex gap-2 border-b border-white/5 pb-4 overflow-x-auto whitespace-nowrap scrollbar-none">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeFilter === filter
                ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                : 'bg-white/5 border border-white/5 text-slate-400 hover:text-white'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModules.map((mod) => (
          <GlassCard key={mod.id} hover={true} className="flex flex-col h-full justify-between">
            <div>
              {/* Card Header */}
              <div className="flex justify-between items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl">
                  {mod.thumbnail}
                </div>
                <Badge variant="default" className="text-indigo-400 font-semibold border border-indigo-500/10">
                  {mod.category}
                </Badge>
              </div>

              {/* Title & Desc */}
              <h3 className="text-lg font-bold text-white mt-4 line-clamp-1">{mod.title}</h3>
              <p className="text-slate-400 text-sm mt-2 line-clamp-2 leading-relaxed">
                {mod.description}
              </p>

              {/* Meta information */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold mt-4 text-slate-500 border-t border-white/5 pt-4">
                <Badge variant={getDifficultyBadge(mod.difficulty)}>
                  {mod.difficulty}
                </Badge>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} /> {mod.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen size={12} /> {mod.lessons} Lessons
                </span>
              </div>
            </div>

            {/* Bottom Progress/CTA */}
            <div className="mt-6 pt-4 border-t border-white/5">
              {mod.progress > 0 && (
                <div className="mb-4 space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-500">Course Progress</span>
                    <span className="text-slate-300">{mod.progress}%</span>
                  </div>
                  <ProgressBar value={mod.progress} size="sm" />
                </div>
              )}
              
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold text-amber-400 bg-amber-400/5 border border-amber-400/10 px-2 py-1 rounded-lg flex items-center gap-1">
                  <Award size={12} /> +{mod.xpReward} XP
                </span>
                <Link to={`/modules/${mod.id}`}>
                  <Button size="sm" variant={mod.progress === 100 ? 'secondary' : 'primary'}>
                    {mod.progress === 100 ? 'Review' : mod.progress > 0 ? 'Continue' : 'Start'}
                  </Button>
                </Link>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
