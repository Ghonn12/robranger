import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, Paperclip, Plus, MessageSquare, Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import toast from 'react-hot-toast';
import { conversations, chatMessages, suggestedQuestions } from '../data/messages';
import GlassCard from '../components/common/GlassCard';
import Button from '../components/common/Button';

export default function MentorPage() {
  const [activeConv, setActiveConv] = useState(conversations[0].id);
  const [messages, setMessages] = useState(chatMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: `msg_user_${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false);
      const aiMsg = {
        id: `msg_ai_${Date.now()}`,
        role: 'assistant',
        content: `That's a great question about **"${text}"**! 

In Roblox development and Lua scripting, this is a very common topic. Let's break down how we can work with it:

## Core Implementation Steps

1. **Get Service Context**:
   Always grab the necessary Roblox services at the top of your script.
   \`\`\`lua
   local Players = game:GetService("Players")
   local TweenService = game:GetService("TweenService")
   \`\`\`

2. **Handle Events**:
   Connect events properly inside local scripts or server scripts depending on replication needs.
   \`\`\`lua
   Players.PlayerAdded:Connect(function(player)
       print(player.Name .. " has entered the experience!")
   end)
   \`\`\`

3. **Wrap in Safeties**:
   For database persistence and web calls, remember to use \`pcall\` to catch API failures.

> 💡 **Pro tip:** Always place client-side UI animations inside a \`LocalScript\` underneath \`PlayerGui\` to keep the server lag-free!

Would you like me to write a full template script or help you debug a specific error from your output console? 🚀`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Left panel: Conversation History */}
      <div className="hidden md:flex flex-col w-72 bg-slate-900/60 border border-white/5 rounded-2xl p-4 h-full backdrop-blur-2xl">
        <Button 
          onClick={() => {
            setMessages([]);
            toast.success('Started a new conversation thread!');
          }}
          className="w-full flex items-center justify-center gap-2 py-3 shadow-lg shadow-indigo-500/10 mb-4"
        >
          <Plus size={16} /> New Chat
        </Button>
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {conversations.map((conv) => {
            const isActive = activeConv === conv.id;
            return (
              <div
                key={conv.id}
                onClick={() => {
                  setActiveConv(conv.id);
                  setMessages(chatMessages); // Reset/load mock messages
                  toast.success(`Switched thread: ${conv.title}`);
                }}
                className={`p-3 rounded-xl cursor-pointer border transition-all ${
                  isActive
                    ? 'bg-indigo-500/15 border-indigo-500/20 text-white'
                    : 'bg-white/[0.01] border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <MessageSquare size={14} className={isActive ? 'text-indigo-400' : 'text-slate-500'} />
                  <span className="text-sm font-semibold truncate flex-1">{conv.title}</span>
                </div>
                <p className="text-xs text-slate-500 truncate mt-1">{conv.lastMessage}</p>
                <div className="text-[10px] text-slate-600 text-right mt-1.5">{conv.date}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main chat window */}
      <div className="flex-1 flex flex-col bg-slate-900/40 border border-white/5 rounded-2xl h-full backdrop-blur-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/5 flex items-center gap-3 bg-white/[0.01]">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-white text-base">RobRangers AI Mentor</h3>
            <p className="text-xs text-emerald-400 flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> Online Copilot
            </p>
          </div>
        </div>

        {/* Message Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-3xl">
                🤖
              </div>
              <h4 className="text-lg font-bold text-white">Ask anything about Roblox Lua!</h4>
              <p className="text-slate-400 text-sm max-w-sm">
                I can help you build leaderboards, fix syntax errors, write animation sequences, or create multiplayer teleporters.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div 
                  key={msg.id}
                  className={`flex items-start gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white flex-shrink-0 text-sm">
                      🤖
                    </div>
                  )}
                  <div className={`space-y-1 max-w-[80%] ${isUser ? 'order-1' : 'order-2'}`}>
                    <div className={`p-4 rounded-2xl border text-sm leading-relaxed ${
                      isUser
                        ? 'bg-indigo-500/20 border-indigo-500/30 text-white rounded-tr-sm'
                        : 'bg-white/5 border-white/10 text-slate-200 rounded-tl-sm markdown-body'
                    }`}>
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                    <div className={`text-[10px] text-slate-500 px-1 ${isUser ? 'text-right' : 'text-left'}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })
          )}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-start gap-4 justify-start">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white flex-shrink-0 text-sm animate-pulse">
                🤖
              </div>
              <div className="p-4 rounded-2xl border bg-white/5 border-white/10 text-slate-300 rounded-tl-sm flex items-center gap-1.5">
                {[0, 0.15, 0.3].map((delay, idx) => (
                  <motion.span
                    key={idx}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      delay,
                      ease: 'easeInOut',
                    }}
                    className="w-2.5 h-2.5 bg-indigo-400 rounded-full"
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Footer actions & text field */}
        <div className="p-4 border-t border-white/5 bg-slate-950/20 space-y-3">
          {/* Suggested Prompts */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none whitespace-nowrap">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="px-3.5 py-1.5 bg-white/5 border border-white/8 hover:bg-indigo-500/10 hover:border-indigo-500/20 transition-all text-xs font-semibold text-slate-400 hover:text-indigo-300 rounded-full cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Text Input Row */}
          <div className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-xl p-1.5 focus-within:border-indigo-500/50 transition-colors">
            <button 
              onClick={() => toast.success('Attachment modal opened (mock)')}
              className="p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"
            >
              <Paperclip size={18} />
            </button>
            <button 
              onClick={() => toast.success('Microphone listener started (mock)')}
              className="p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"
            >
              <Mic size={18} />
            </button>
            <input
              type="text"
              placeholder="Ask the AI Virtual Mentor for help..."
              className="flex-grow bg-transparent text-sm text-white placeholder-slate-500 outline-none px-2"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button
              onClick={() => handleSend()}
              className="p-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 rounded-lg text-white transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-500/25"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
