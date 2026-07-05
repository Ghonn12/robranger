/**
 * Mock achievements data for the progress tracking system.
 */

export const achievements = [
  { id: 'ach_001', name: 'First Login', icon: '🎉', description: 'Logged into RobRangers for the first time', xp: 10, unlocked: true, unlockedAt: '2026-01-15' },
  { id: 'ach_002', name: 'Hello World', icon: '👋', description: 'Wrote your first Lua script', xp: 25, unlocked: true, unlockedAt: '2026-01-16' },
  { id: 'ach_003', name: 'Quick Learner', icon: '📚', description: 'Completed your first module', xp: 50, unlocked: true, unlockedAt: '2026-01-20' },
  { id: 'ach_004', name: 'Challenge Accepted', icon: '🎯', description: 'Completed your first challenge', xp: 50, unlocked: true, unlockedAt: '2026-01-22' },
  { id: 'ach_005', name: 'Bug Squasher', icon: '🐛', description: 'Fixed 10 bugs in your code', xp: 100, unlocked: true, unlockedAt: '2026-02-01' },
  { id: 'ach_006', name: 'Speed Demon', icon: '⚡', description: 'Completed 5 modules in one week', xp: 150, unlocked: true, unlockedAt: '2026-02-15' },
  { id: 'ach_007', name: 'Community Helper', icon: '🤝', description: 'Helped 20 other learners', xp: 200, unlocked: true, unlockedAt: '2026-03-01' },
  { id: 'ach_008', name: 'Quiz Master', icon: '💎', description: 'Scored 100% on 10 quizzes', xp: 250, unlocked: true, unlockedAt: '2026-03-20' },
  { id: 'ach_009', name: 'Streak Warrior', icon: '🔥', description: 'Maintained a 30-day learning streak', xp: 300, unlocked: false },
  { id: 'ach_010', name: 'Project Publisher', icon: '🚀', description: 'Published your first project to showcase', xp: 200, unlocked: false },
  { id: 'ach_011', name: 'Networking Pro', icon: '🌐', description: 'Completed the Multiplayer & Networking module', xp: 350, unlocked: false },
  { id: 'ach_012', name: 'Game Master', icon: '👑', description: 'Reach Level 25', xp: 500, unlocked: false },
];

export const progressData = {
  weeklyProgress: [
    { day: 'Mon', hours: 2.5, xp: 120 },
    { day: 'Tue', hours: 1.8, xp: 85 },
    { day: 'Wed', hours: 3.2, xp: 160 },
    { day: 'Thu', hours: 2.0, xp: 95 },
    { day: 'Fri', hours: 2.8, xp: 140 },
    { day: 'Sat', hours: 4.5, xp: 220 },
    { day: 'Sun', hours: 3.0, xp: 150 },
  ],
  monthlyXP: [
    { month: 'Jan', xp: 450 },
    { month: 'Feb', xp: 820 },
    { month: 'Mar', xp: 1150 },
    { month: 'Apr', xp: 980 },
    { month: 'May', xp: 1300 },
    { month: 'Jun', xp: 750 },
  ],
  skillRadar: [
    { skill: 'Lua Scripting', value: 85, fullMark: 100 },
    { skill: 'UI Design', value: 65, fullMark: 100 },
    { skill: 'Game Logic', value: 78, fullMark: 100 },
    { skill: 'Networking', value: 40, fullMark: 100 },
    { skill: 'Data Stores', value: 30, fullMark: 100 },
    { skill: 'Animation', value: 55, fullMark: 100 },
  ],
  activityTimeline: [
    { id: 'at1', type: 'module', title: 'Completed Introduction to Lua', date: '2026-06-30', xp: 200 },
    { id: 'at2', type: 'challenge', title: 'Finished Color Changing Script challenge', date: '2026-06-29', xp: 100 },
    { id: 'at3', type: 'badge', title: 'Earned "Code Master" badge', date: '2026-06-28', xp: 0 },
    { id: 'at4', type: 'project', title: 'Published Obby Adventure', date: '2026-06-27', xp: 150 },
    { id: 'at5', type: 'module', title: 'Started Scripting Game Mechanics', date: '2026-06-26', xp: 0 },
    { id: 'at6', type: 'streak', title: 'Reached 14-day streak!', date: '2026-06-25', xp: 50 },
    { id: 'at7', type: 'challenge', title: 'Completed Build a Part Tower', date: '2026-06-24', xp: 75 },
    { id: 'at8', type: 'module', title: 'Completed Roblox Studio Basics', date: '2026-06-22', xp: 300 },
  ],
};
