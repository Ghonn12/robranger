import React, { useState } from 'react';
import { 
  User, Edit, Save, BookOpen, Target, Clock, Flame, 
  Plus, Trash2, Award, ExternalLink, Calendar 
} from 'lucide-react';
import toast from 'react-hot-toast';
import { currentUser } from '../data/users';
import { progressData } from '../data/achievements';
import { projects } from '../data/projects';
import GlassCard from '../components/common/GlassCard';
import Avatar from '../components/common/Avatar';
import Badge from '../components/common/Badge';
import ProgressBar from '../components/common/ProgressBar';
import Button from '../components/common/Button';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(currentUser.bio);
  const [skills, setSkills] = useState(currentUser.skills);
  const [newSkill, setNewSkill] = useState('');
  const [goals, setGoals] = useState(currentUser.learningGoals);
  const [newGoal, setNewGoal] = useState('');

  // Filter showcase projects by creator
  const userProjects = projects.filter((p) => p.creator === currentUser.username);

  const handleSave = () => {
    setIsEditing(false);
    toast.success('Profile details saved to client state!');
  };

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    if (skills.includes(newSkill)) {
      toast.error('Skill already exists');
      return;
    }
    setSkills([...skills, newSkill.trim()]);
    setNewSkill('');
  };

  const handleRemoveSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleAddGoal = () => {
    if (!newGoal.trim()) return;
    setGoals([...goals, newGoal.trim()]);
    setNewGoal('');
    toast.success('Learning objective added!');
  };

  const handleRemoveGoal = (index) => {
    setGoals(goals.filter((_, idx) => idx !== index));
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <GlassCard className="p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[30%] h-full bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-5 items-center">
            <Avatar name={currentUser.username} size="xl" className="border-4 border-indigo-500/20" />
            <div className="space-y-2 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <h2 className="text-2xl font-bold text-white">{currentUser.username}</h2>
                <Badge variant="primary" className="text-xs py-0.5 font-bold uppercase tracking-wider">
                  Level {currentUser.level}
                </Badge>
              </div>
              
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold justify-center sm:justify-start">
                <Calendar size={12} /> Joined {currentUser.joinedAt}
              </div>

              {/* Bio block */}
              {isEditing ? (
                <textarea
                  className="w-full sm:w-96 bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-slate-300 focus:outline-none focus:border-indigo-500"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                />
              ) : (
                <p className="text-sm text-slate-400 max-w-md">{bio}</p>
              )}
            </div>
          </div>

          <div className="w-full md:w-auto">
            {isEditing ? (
              <Button size="sm" onClick={handleSave} className="w-full flex items-center justify-center gap-2">
                <Save size={14} /> Save Profile
              </Button>
            ) : (
              <Button size="sm" variant="secondary" onClick={() => setIsEditing(true)} className="w-full flex items-center justify-center gap-2">
                <Edit size={14} /> Edit Profile
              </Button>
            )}
          </div>
        </div>

        {/* XP Progress indicator */}
        <div className="mt-6 pt-6 border-t border-white/5 max-w-xl">
          <div className="flex justify-between text-xs font-semibold mb-2">
            <span className="text-slate-500">XP Progress ({currentUser.xp} / {currentUser.xpToNextLevel} XP)</span>
            <span className="text-indigo-400">{Math.round((currentUser.xp / currentUser.xpToNextLevel) * 100)}%</span>
          </div>
          <ProgressBar value={(currentUser.xp / currentUser.xpToNextLevel) * 100} size="sm" />
        </div>
      </GlassCard>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Completed Modules', value: currentUser.completedModules, icon: BookOpen, color: 'text-indigo-400 bg-indigo-500/10' },
          { label: 'Challenges Done', value: currentUser.completedChallenges, icon: Target, color: 'text-cyan-400 bg-cyan-500/10' },
          { label: 'Learning Hours', value: currentUser.totalLearningHours, icon: Clock, color: 'text-purple-400 bg-purple-500/10' },
          { label: 'Current Streak', value: `${currentUser.streak} Days`, icon: Flame, color: 'text-orange-400 bg-orange-500/10' },
        ].map((st, idx) => {
          const Icon = st.icon;
          return (
            <GlassCard key={idx} className="p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${st.color}`}>
                <Icon size={18} />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wide">{st.label}</div>
                <div className="text-lg font-bold text-white mt-0.5">{st.value}</div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Skills & Learning Goals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills Card */}
        <GlassCard>
          <h3 className="text-base font-bold text-white mb-4">Skills Tag board</h3>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <div key={skill} className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-slate-300">
                  {skill}
                  {isEditing && (
                    <button onClick={() => handleRemoveSkill(skill)} className="text-rose-400 hover:text-rose-300">
                      &times;
                    </button>
                  )}
                </div>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add skill..."
                  className="bg-white/5 border border-white/10 text-xs rounded-lg px-3 py-2 text-white focus:outline-none flex-grow"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                />
                <Button size="sm" onClick={handleAddSkill}>Add</Button>
              </div>
            )}
          </div>
        </GlassCard>

        {/* Goals Card */}
        <GlassCard>
          <h3 className="text-base font-bold text-white mb-4">Learning Objectives</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              {goals.map((goal, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-slate-300">
                  <span>{goal}</span>
                  <button onClick={() => handleRemoveGoal(idx)} className="text-slate-500 hover:text-rose-400">
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="New objective..."
                className="bg-white/5 border border-white/10 text-xs rounded-lg px-3 py-2 text-white focus:outline-none flex-grow"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
              />
              <Button size="sm" onClick={handleAddGoal}>
                <Plus size={12} />
              </Button>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Badges Collection */}
      <GlassCard>
        <h3 className="text-base font-bold text-white mb-4">Earned Badges</h3>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none whitespace-nowrap">
          {currentUser.badges.map((badge) => (
            <div key={badge.id} className="flex-shrink-0 w-28 p-3 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-1">
              <div className="text-3xl">{badge.icon}</div>
              <div className="text-xs font-bold text-white truncate">{badge.name}</div>
              <div className="text-[9px] text-slate-500 font-semibold">{badge.earnedAt}</div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Published Projects */}
      <GlassCard>
        <h3 className="text-base font-bold text-white mb-4">My Showcase Projects</h3>
        {userProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {userProjects.map((p) => (
              <div key={p.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{p.thumbnail}</span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">{p.title}</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5 truncate max-w-[150px]">{p.description}</p>
                  </div>
                </div>
                <div className="flex gap-2.5 items-center">
                  <span className="text-xs text-slate-400 font-semibold">{p.likes} Likes</span>
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="flex items-center gap-1 text-xs py-1"
                    onClick={() => toast.success(`Viewing analytics for: "${p.title}" (mock)`)}
                  >
                    Stats
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-xs text-slate-500 py-4">No published projects yet.</div>
        )}
      </GlassCard>
    </div>
  );
}
