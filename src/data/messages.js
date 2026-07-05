/**
 * Mock AI Mentor conversation data.
 */

export const conversations = [
  { id: 'conv_001', title: 'Lua Variables Help', lastMessage: 'Variables in Lua can hold any type...', date: '2026-07-04', unread: false },
  { id: 'conv_002', title: 'Remote Events Debug', lastMessage: 'The issue is with your FireServer call...', date: '2026-07-03', unread: false },
  { id: 'conv_003', title: 'UI Animation Tips', lastMessage: 'Use TweenService for smooth animations...', date: '2026-07-02', unread: true },
  { id: 'conv_004', title: 'DataStore Best Practices', lastMessage: 'Always wrap DataStore calls in pcall...', date: '2026-07-01', unread: false },
  { id: 'conv_005', title: 'Game Architecture', lastMessage: 'A modular approach works best for...', date: '2026-06-30', unread: false },
];

export const chatMessages = [
  {
    id: 'msg_001',
    role: 'user',
    content: 'Can you explain how Lua variables work in Roblox?',
    timestamp: '10:30 AM',
  },
  {
    id: 'msg_002',
    role: 'assistant',
    content: `Great question! In Lua (used by Roblox), variables are containers that store data. Here's what you need to know:

## Variable Types

### Local Variables
\`\`\`lua
local playerName = "Alex"
local score = 100
local isAlive = true
\`\`\`

Local variables are only accessible within the scope they're defined in (like a function or block).

### Global Variables
\`\`\`lua
playerName = "Alex"  -- No 'local' keyword
\`\`\`

⚠️ **Avoid global variables** — they can cause bugs and are slower than local ones.

## Data Types

| Type | Example | Description |
|------|---------|-------------|
| string | \`"Hello"\` | Text data |
| number | \`42\`, \`3.14\` | Numeric values |
| boolean | \`true\`/\`false\` | Logical values |
| nil | \`nil\` | No value |
| table | \`{1, 2, 3}\` | Collections |

## Best Practices
1. Always use \`local\` keyword
2. Use descriptive names (\`playerHealth\` not \`ph\`)
3. Initialize variables before use

Would you like me to explain any of these concepts in more detail? 🚀`,
    timestamp: '10:31 AM',
  },
  {
    id: 'msg_003',
    role: 'user',
    content: 'How do tables work? Can you show me an example?',
    timestamp: '10:33 AM',
  },
  {
    id: 'msg_004',
    role: 'assistant',
    content: `Absolutely! Tables are Lua's most powerful data structure — they can act as arrays, dictionaries, or objects.

## Array-style Tables
\`\`\`lua
local fruits = {"Apple", "Banana", "Cherry"}
print(fruits[1])  -- "Apple" (Lua uses 1-based indexing!)

-- Loop through
for i, fruit in ipairs(fruits) do
    print(i, fruit)
end
\`\`\`

## Dictionary-style Tables
\`\`\`lua
local player = {
    name = "Alex",
    level = 12,
    health = 100,
    inventory = {"Sword", "Shield"}
}

print(player.name)    -- "Alex"
print(player["level"]) -- 12
\`\`\`

## Useful Table Operations
\`\`\`lua
-- Insert
table.insert(fruits, "Mango")

-- Remove
table.remove(fruits, 2)  -- Removes "Banana"

-- Length
print(#fruits)  -- Number of elements

-- Check if key exists
if player.name then
    print("Player has a name!")
end
\`\`\`

> 💡 **Pro tip:** In Roblox, tables are commonly used for inventory systems, configuration settings, and data storage!

Want me to show you a practical Roblox example using tables? 📝`,
    timestamp: '10:34 AM',
  },
];

export const suggestedQuestions = [
  'Explain Lua Variables',
  'Debug my Roblox Script',
  'How do I use Remote Events?',
  'Best practices for DataStores',
  'How to create a GUI button',
  'Explain OOP in Lua',
];
