/**
 * Mock user data for the RobRangers platform.
 */

export const currentUser = {
  id: 'usr_001',
  username: 'AlexCoder',
  email: 'alex@robrangers.com',
  avatar: null,
  bio: 'Passionate Roblox developer and Lua enthusiast. Building immersive experiences one script at a time.',
  level: 12,
  xp: 4850,
  xpToNextLevel: 5500,
  streak: 14,
  coins: 2340,
  joinedAt: '2026-01-15',
  completedModules: 18,
  completedChallenges: 42,
  totalLearningHours: 156,
  skills: ['Lua Scripting', 'UI Design', 'Game Logic', 'Remote Events', 'Data Stores'],
  learningGoals: ['Master advanced scripting', 'Build multiplayer game', 'Publish to Roblox'],
  badges: [
    { id: 'b1', name: 'First Script', icon: '🏅', description: 'Wrote your first Lua script', earnedAt: '2026-01-16' },
    { id: 'b2', name: 'Bug Squasher', icon: '🐛', description: 'Fixed 10 bugs in your code', earnedAt: '2026-02-01' },
    { id: 'b3', name: 'Speed Learner', icon: '⚡', description: 'Completed 5 modules in one week', earnedAt: '2026-02-15' },
    { id: 'b4', name: 'Community Star', icon: '⭐', description: 'Helped 20 other learners', earnedAt: '2026-03-01' },
    { id: 'b5', name: 'Code Master', icon: '💎', description: 'Scored 100% on 10 quizzes', earnedAt: '2026-03-20' },
    { id: 'b6', name: 'Streak Warrior', icon: '🔥', description: '30-day learning streak', earnedAt: '2026-04-15' },
  ],
  certificates: [
    { id: 'c1', name: 'Lua Fundamentals', issuedAt: '2026-02-20', credential: 'RR-LUA-001' },
    { id: 'c2', name: 'Roblox Studio Basics', issuedAt: '2026-03-15', credential: 'RR-RSB-002' },
    { id: 'c3', name: 'Game UI Design', issuedAt: '2026-04-10', credential: 'RR-UID-003' },
  ],
};

export const leaderboardUsers = [
  { id: 'usr_010', rank: 1, username: 'NinjaCoder99', avatar: null, xp: 12450, completedChallenges: 89, level: 25, streak: 45 },
  { id: 'usr_011', rank: 2, username: 'PixelQueen', avatar: null, xp: 11200, completedChallenges: 82, level: 23, streak: 38 },
  { id: 'usr_012', rank: 3, username: 'ScriptWizard', avatar: null, xp: 10800, completedChallenges: 78, level: 22, streak: 32 },
  { id: 'usr_001', rank: 4, username: 'AlexCoder', avatar: null, xp: 4850, completedChallenges: 42, level: 12, streak: 14 },
  { id: 'usr_013', rank: 5, username: 'LuaMaster', avatar: null, xp: 4600, completedChallenges: 40, level: 11, streak: 21 },
  { id: 'usr_014', rank: 6, username: 'GameDevPro', avatar: null, xp: 4200, completedChallenges: 38, level: 10, streak: 18 },
  { id: 'usr_015', rank: 7, username: 'RobloxRookie', avatar: null, xp: 3800, completedChallenges: 35, level: 9, streak: 12 },
  { id: 'usr_016', rank: 8, username: 'CodeNinja', avatar: null, xp: 3500, completedChallenges: 32, level: 9, streak: 10 },
  { id: 'usr_017', rank: 9, username: 'BuilderMax', avatar: null, xp: 3200, completedChallenges: 30, level: 8, streak: 8 },
  { id: 'usr_018', rank: 10, username: 'PixelPioneer', avatar: null, xp: 2900, completedChallenges: 27, level: 7, streak: 15 },
];
