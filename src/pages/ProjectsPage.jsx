import React, { useState } from 'react';
import { Search, Heart, Download, Eye, Star } from 'lucide-react';
import { projects as mockProjects } from '../data/projects';
import GlassCard from '../components/common/GlassCard';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import toast from 'react-hot-toast';

export default function ProjectsPage() {
  const [projects, setProjects] = useState(mockProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Popular', 'Newest', 'Beginner', 'Intermediate', 'Advanced'];

  const handleLike = (id) => {
    setProjects((prev) => 
      prev.map((p) => {
        if (p.id === id) {
          const isLiked = p.isLiked;
          return {
            ...p,
            likes: isLiked ? p.likes - 1 : p.likes + 1,
            isLiked: !isLiked,
          };
        }
        return p;
      })
    );
    toast.success('Project liked!');
  };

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

  // Filter & Sort Logic
  let filtered = projects.filter((p) => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (activeFilter !== 'All') {
    if (activeFilter === 'Popular') {
      filtered = [...filtered].sort((a, b) => b.likes - a.likes);
    } else if (activeFilter === 'Newest') {
      filtered = [...filtered].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
      filtered = filtered.filter(p => p.difficulty.toLowerCase() === activeFilter.toLowerCase());
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white">Roblox Project Showcase</h2>
          <p className="text-slate-400 text-sm mt-1.5">
            Discover, review, and fork games published by fellow developers on the RobRangers network.
          </p>
        </div>
        <Button onClick={() => toast.success('Upload showcase wizard opened (mock)')} className="shadow-lg shadow-indigo-500/10">
          Publish Project
        </Button>
      </div>

      {/* Filter Row */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between border-b border-white/5 pb-4">
        {/* Search */}
        <div className="relative max-w-md w-full">
          <input
            type="text"
            placeholder="Search projects..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 pl-10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search size={16} className="absolute left-3.5 top-3.5 text-slate-500" />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeFilter === filter
                  ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                  : 'bg-white/5 border border-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <GlassCard key={p.id} hover={true} className="flex flex-col h-full justify-between relative overflow-hidden" padding="p-0">
            {p.featured && (
              <span className="absolute top-3 right-3 bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 z-10">
                <Star size={10} fill="currentColor" /> Featured
              </span>
            )}

            {/* Simulated Banner Emoji */}
            <div className="h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-b border-white/5 flex items-center justify-center text-5xl">
              {p.thumbnail}
            </div>

            <div className="p-5 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-bold text-white text-base truncate flex-1">{p.title}</h3>
                </div>
                <div className="text-xs text-slate-500 font-semibold mt-1">by {p.creator}</div>
                <p className="text-slate-400 text-xs mt-3 leading-relaxed line-clamp-2">{p.description}</p>
                
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge variant="default" className="text-indigo-400 font-semibold border border-indigo-500/10">
                    {p.category}
                  </Badge>
                  <Badge variant={getDifficultyBadge(p.difficulty)}>
                    {p.difficulty}
                  </Badge>
                </div>
              </div>

              {/* Action Rows */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                  <button 
                    onClick={() => handleLike(p.id)}
                    className={`flex items-center gap-1.5 transition-colors ${
                      p.isLiked ? 'text-rose-400' : 'hover:text-rose-400'
                    }`}
                  >
                    <Heart size={14} fill={p.isLiked ? 'currentColor' : 'none'} /> {p.likes}
                  </button>
                  <span className="flex items-center gap-1.5">
                    <Download size={14} /> {p.downloads}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="px-2"
                    onClick={() => toast.success(`Launching Roblox Studio to edit: "${p.title}" (mock)`)}
                    title="Open in Roblox Studio"
                  >
                    Edit
                  </Button>
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    className="px-3"
                    onClick={() => toast.success(`Viewing details for: "${p.title}" (mock)`)}
                  >
                    Details
                  </Button>
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
