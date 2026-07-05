/**
 * Mock learning modules data for the RobRangers platform.
 */

export const modules = [
  {
    id: 'mod_001',
    title: 'Introduction to Lua',
    description: 'Learn the fundamentals of Lua programming language used in Roblox Studio.',
    thumbnail: '🎯',
    category: 'Fundamentals',
    difficulty: 'Beginner',
    duration: '2 hours',
    lessons: 8,
    completedLessons: 8,
    progress: 100,
    xpReward: 200,
    objectives: ['Understand Lua syntax', 'Work with variables', 'Control flow statements', 'Functions and scope'],
    tags: ['Lua', 'Basics', 'Variables'],
  },
  {
    id: 'mod_002',
    title: 'Roblox Studio Basics',
    description: 'Get started with Roblox Studio — the powerful game development environment.',
    thumbnail: '🏗️',
    category: 'Studio',
    difficulty: 'Beginner',
    duration: '3 hours',
    lessons: 10,
    completedLessons: 10,
    progress: 100,
    xpReward: 300,
    objectives: ['Navigate the Studio interface', 'Create and manipulate parts', 'Use the Explorer panel', 'Basic terrain editing'],
    tags: ['Studio', 'Interface', 'Parts'],
  },
  {
    id: 'mod_003',
    title: 'Scripting Game Mechanics',
    description: 'Build interactive game mechanics using Lua scripts in Roblox Studio.',
    thumbnail: '⚙️',
    category: 'Scripting',
    difficulty: 'Intermediate',
    duration: '4 hours',
    lessons: 12,
    completedLessons: 7,
    progress: 58,
    xpReward: 450,
    objectives: ['Player movement systems', 'Health and damage', 'Collectible items', 'Score tracking'],
    tags: ['Scripting', 'Mechanics', 'Gameplay'],
  },
  {
    id: 'mod_004',
    title: 'User Interface Design',
    description: 'Create stunning in-game UIs with Roblox GUI elements and scripting.',
    thumbnail: '🎨',
    category: 'UI/UX',
    difficulty: 'Intermediate',
    duration: '3.5 hours',
    lessons: 9,
    completedLessons: 3,
    progress: 33,
    xpReward: 400,
    objectives: ['ScreenGui and Frame layouts', 'TextLabels and buttons', 'Tweening animations', 'Responsive UI scaling'],
    tags: ['UI', 'Design', 'GUI'],
  },
  {
    id: 'mod_005',
    title: 'Multiplayer & Networking',
    description: 'Master Remote Events, Remote Functions, and multiplayer game architecture.',
    thumbnail: '🌐',
    category: 'Networking',
    difficulty: 'Advanced',
    duration: '5 hours',
    lessons: 14,
    completedLessons: 0,
    progress: 0,
    xpReward: 600,
    objectives: ['Client-server architecture', 'RemoteEvents and RemoteFunctions', 'Data replication', 'Anti-cheat basics'],
    tags: ['Multiplayer', 'Networking', 'RemoteEvents'],
  },
  {
    id: 'mod_006',
    title: 'Data Persistence',
    description: 'Save and load player data using DataStores and ProfileService.',
    thumbnail: '💾',
    category: 'Data',
    difficulty: 'Advanced',
    duration: '4 hours',
    lessons: 11,
    completedLessons: 0,
    progress: 0,
    xpReward: 550,
    objectives: ['DataStore API', 'ProfileService setup', 'Data serialization', 'Error handling and retries'],
    tags: ['DataStore', 'Saving', 'ProfileService'],
  },
  {
    id: 'mod_007',
    title: 'Animation & Visual Effects',
    description: 'Create smooth animations and stunning visual effects for your games.',
    thumbnail: '✨',
    category: 'Animation',
    difficulty: 'Intermediate',
    duration: '3 hours',
    lessons: 8,
    completedLessons: 0,
    progress: 0,
    xpReward: 350,
    objectives: ['Animation editor', 'TweenService mastery', 'Particle effects', 'Beam and trail effects'],
    tags: ['Animation', 'VFX', 'TweenService'],
  },
  {
    id: 'mod_008',
    title: 'Game Monetization',
    description: 'Learn to monetize your Roblox games with DevProducts, GamePasses, and more.',
    thumbnail: '💰',
    category: 'Business',
    difficulty: 'Advanced',
    duration: '2.5 hours',
    lessons: 7,
    completedLessons: 0,
    progress: 0,
    xpReward: 400,
    objectives: ['Developer Products', 'GamePasses', 'Premium Payouts', 'Monetization strategies'],
    tags: ['Monetization', 'GamePass', 'DevProducts'],
  },
];

export const moduleDetail = {
  id: 'mod_003',
  title: 'Scripting Game Mechanics',
  lessons: [
    { id: 'l1', title: 'Player Movement System', duration: '20 min', completed: true, type: 'video' },
    { id: 'l2', title: 'Health & Damage System', duration: '25 min', completed: true, type: 'video' },
    { id: 'l3', title: 'Collectible Items', duration: '18 min', completed: true, type: 'interactive' },
    { id: 'l4', title: 'Score Tracking', duration: '22 min', completed: true, type: 'video' },
    { id: 'l5', title: 'Power-Ups & Buffs', duration: '30 min', completed: true, type: 'interactive' },
    { id: 'l6', title: 'Enemy AI Basics', duration: '35 min', completed: true, type: 'video' },
    { id: 'l7', title: 'Projectile Systems', duration: '28 min', completed: true, type: 'interactive' },
    { id: 'l8', title: 'Checkpoint & Respawn', duration: '20 min', completed: false, type: 'video' },
    { id: 'l9', title: 'Inventory System', duration: '40 min', completed: false, type: 'interactive' },
    { id: 'l10', title: 'Quest System Basics', duration: '35 min', completed: false, type: 'video' },
    { id: 'l11', title: 'Sound Effects & Music', duration: '15 min', completed: false, type: 'video' },
    { id: 'l12', title: 'Final Project', duration: '60 min', completed: false, type: 'project' },
  ],
  codeSnippet: `-- Player Movement System
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")

local SPEED = 16
local JUMP_POWER = 50

local function setupCharacter(character)
    local humanoid = character:WaitForChild("Humanoid")
    humanoid.WalkSpeed = SPEED
    humanoid.JumpPower = JUMP_POWER
    
    -- Add sprint ability
    local isSprinting = false
    humanoid:GetPropertyChangedSignal("MoveDirection"):Connect(function()
        if isSprinting then
            humanoid.WalkSpeed = SPEED * 1.5
        else
            humanoid.WalkSpeed = SPEED
        end
    end)
end

Players.PlayerAdded:Connect(function(player)
    player.CharacterAdded:Connect(setupCharacter)
end)`,
  quizQuestions: [
    {
      question: 'What service is used to handle player input in Roblox?',
      options: ['UserInputService', 'PlayerService', 'InputManager', 'ControllerService'],
      correct: 0,
    },
    {
      question: 'Which property controls a character\'s walking speed?',
      options: ['Speed', 'WalkSpeed', 'MoveSpeed', 'Velocity'],
      correct: 1,
    },
    {
      question: 'What event fires when a new player joins the game?',
      options: ['PlayerJoined', 'PlayerAdded', 'OnPlayerEnter', 'NewPlayer'],
      correct: 1,
    },
  ],
};
