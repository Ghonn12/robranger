import React, { useState } from 'react';
import { 
  Palette, Bell, Globe, Lock, Shield, User, Trash2, CheckCircle2 
} from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('appearance');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Toggles state
  const [themeDark, setThemeDark] = useState(true);
  const [emailNotify, setEmailNotify] = useState(true);
  const [pushNotify, setPushNotify] = useState(true);
  const [challengeRemind, setChallengeRemind] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);
  const [publicProfile, setPublicProfile] = useState(true);
  const [leaderboardShow, setLeaderboardShow] = useState(true);

  const sections = [
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'privacy', label: 'Privacy Control', icon: Shield },
    { id: 'account', label: 'Account Data', icon: User },
    { id: 'security', label: 'Security & Pass', icon: Lock },
    { id: 'danger', label: 'Danger Zone', icon: Trash2 },
  ];

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    toast.success('Password updated successfully (mock)!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleDeleteAccount = () => {
    setIsModalOpen(false);
    toast.error('Account deletion requested! Redirecting (mock)...');
  };

  // Styled toggle switch helper
  const renderToggle = (state, setState) => (
    <div
      onClick={() => setState(!state)}
      className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-all flex items-center ${
        state ? 'bg-indigo-500 justify-end' : 'bg-slate-700 justify-start'
      }`}
    >
      <div className="w-4 h-4 rounded-full bg-white shadow" />
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Left Navigation */}
      <div className="w-full md:w-64 flex flex-row md:flex-col gap-2 overflow-x-auto whitespace-nowrap md:overflow-visible pb-2 md:pb-0 scrollbar-none">
        {sections.map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all text-left flex-shrink-0 w-full ${
                isActive
                  ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/25'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={16} />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right Content Panel */}
      <div className="flex-grow">
        <GlassCard>
          {activeSection === 'appearance' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">Appearance Settings</h3>
                <p className="text-xs text-slate-500 mt-1">Configure theme and canvas fonts.</p>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-white/5">
                <div>
                  <h4 className="text-sm font-bold text-white">Dark Theme Override</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Use dark slate interface optimized for Roblox developers.</p>
                </div>
                {renderToggle(themeDark, setThemeDark)}
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-white">Interface Scale</h4>
                <input type="range" className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500" min="1" max="3" defaultValue="2" />
                <div className="flex justify-between text-[10px] text-slate-600 font-bold">
                  <span>Small</span>
                  <span>Normal</span>
                  <span>Large</span>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">Notifications Preferences</h3>
                <p className="text-xs text-slate-500 mt-1">Choose which messages and reminders you want to receive.</p>
              </div>
              <div className="space-y-2.5">
                {[
                  { title: 'Email Notifications', desc: 'Receive code feedback and achievement reports.', val: emailNotify, set: setEmailNotify },
                  { title: 'Push Alerts', desc: 'Get instant browser reminders when challenges go live.', val: pushNotify, set: setPushNotify },
                  { title: 'Coding Reminders', desc: 'Daily challenge streaks alert notifications.', val: challengeRemind, set: setChallengeRemind },
                  { title: 'Weekly Recap Reports', desc: 'Get summaries of weekly level growth and coin earnings.', val: weeklyReport, set: setWeeklyReport },
                ].map((row, idx) => (
                  <div key={idx} className="flex justify-between items-center py-3 border-b border-white/5">
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">{row.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{row.desc}</p>
                    </div>
                    {renderToggle(row.val, row.set)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'language' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">System Language</h3>
                <p className="text-xs text-slate-500 mt-1">Select the active language translation for course modules.</p>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-slate-400 mb-1">Select Language</label>
                <select className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 w-full max-w-xs">
                  <option value="en">English (US)</option>
                  <option value="id">Indonesian (ID)</option>
                  <option value="es">Spanish (ES)</option>
                </select>
              </div>
            </div>
          )}

          {activeSection === 'privacy' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">Privacy & Safety</h3>
                <p className="text-xs text-slate-500 mt-1">Manage public discoverability and metadata storage.</p>
              </div>
              <div className="space-y-2.5">
                {[
                  { title: 'Public Profile', desc: 'Allow others to view your certificate list and projects.', val: publicProfile, set: setPublicProfile },
                  { title: 'Show on Leaderboard', desc: 'Appear on global ranks for completed coding tasks.', val: leaderboardShow, set: setLeaderboardShow },
                ].map((row, idx) => (
                  <div key={idx} className="flex justify-between items-center py-3 border-b border-white/5">
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">{row.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{row.desc}</p>
                    </div>
                    {renderToggle(row.val, row.set)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'account' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-white">Account Details</h3>
                <p className="text-xs text-slate-500 mt-1">Review credentials connected to your RobRangers profile.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Email Address</span>
                  <div className="text-sm font-semibold text-slate-300 mt-1">alex@robrangers.com</div>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Username</span>
                  <div className="text-sm font-semibold text-slate-300 mt-1">AlexCoder</div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button size="sm" variant="secondary" onClick={() => toast.success('Email update popup opened (mock)')}>
                  Update Email
                </Button>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <form onSubmit={handleUpdatePassword} className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-white">Security & Password</h3>
                <p className="text-xs text-slate-500 mt-1">Change credentials and setup factor validation.</p>
              </div>
              
              <Input
                label="Current Password"
                type="password"
                placeholder="••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />

              <Input
                label="New Password"
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />

              <Input
                label="Confirm New Password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <div className="pt-2">
                <Button type="submit" size="sm">
                  Update Password
                </Button>
              </div>
            </form>
          )}

          {activeSection === 'danger' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/[0.02]">
                <h3 className="text-base font-bold text-rose-400">Danger Zone</h3>
                <p className="text-xs text-rose-500 mt-1.5 leading-relaxed">
                  Deleting your profile will permanently wipe your XP progress, completed modules database, 
                  achievements lists, and downloadable certificates. This operation cannot be reversed.
                </p>
              </div>
              <Button 
                variant="danger" 
                size="sm" 
                className="gap-2 flex items-center justify-center font-bold bg-rose-600 text-white"
                onClick={() => setIsModalOpen(true)}
              >
                <Trash2 size={14} /> Delete Profile Account
              </Button>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Confirmation Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Confirm Account Deletion"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-300 leading-relaxed">
            Are you absolutely sure you want to delete your profile? All level progress, coins, and certificate assets will be permanently removed.
          </p>
          <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" className="bg-rose-600 text-white" onClick={handleDeleteAccount}>
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
