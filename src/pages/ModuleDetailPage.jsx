import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, CheckCircle2, Play, Lock, Copy, Award, BookOpen, Clock, 
  HelpCircle, Check, X, FileText, Code2, PenSquare 
} from 'lucide-react';
import toast from 'react-hot-toast';
import { modules, moduleDetail } from '../data/modules';
import GlassCard from '../components/common/GlassCard';
import Badge from '../components/common/Badge';
import ProgressBar from '../components/common/ProgressBar';
import Button from '../components/common/Button';

export default function ModuleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('lessons');
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [userNotes, setUserNotes] = useState('');

  // Find module from list
  const activeModule = modules.find((m) => m.id === id) || modules[2]; // Fallback to mod_003
  
  // Mix in lessons, code, quizzes from detailed mock
  const detail = {
    ...activeModule,
    ...moduleDetail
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

  const handleCopyCode = () => {
    navigator.clipboard.writeText(detail.codeSnippet);
    toast.success('Code snippet copied to clipboard!');
  };

  const handleQuizAnswer = (qIndex, optIndex) => {
    if (quizSubmitted) return;
    setQuizAnswers((prev) => ({
      ...prev,
      [qIndex]: optIndex,
    }));
  };

  const handleQuizSubmit = () => {
    if (Object.keys(quizAnswers).length < detail.quizQuestions.length) {
      toast.error('Please answer all questions first');
      return;
    }
    setQuizSubmitted(true);
    // Count correct
    let correctCount = 0;
    detail.quizQuestions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correct) correctCount++;
    });
    if (correctCount === detail.quizQuestions.length) {
      toast.success(`Perfect score! +100 XP unlocked! 🏆`);
    } else {
      toast.error(`You got ${correctCount}/${detail.quizQuestions.length} correct. Try again!`);
    }
  };

  const handleQuizReset = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link to="/modules" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
        <ArrowLeft size={16} /> Back to Modules
      </Link>

      {/* Module Overview Header */}
      <GlassCard className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between p-6">
        <div className="flex gap-4 items-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 flex items-center justify-center text-4xl">
            {detail.thumbnail}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="default" className="text-indigo-400 font-semibold border border-indigo-500/10">
                {detail.category}
              </Badge>
              <Badge variant={getDifficultyBadge(detail.difficulty)}>
                {detail.difficulty}
              </Badge>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white mt-1.5">{detail.title}</h2>
            <p className="text-slate-400 text-sm mt-1">{detail.description}</p>
          </div>
        </div>
        <div className="w-full md:w-48 space-y-1.5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-500">Overall Progress</span>
            <span className="text-slate-300">{detail.progress}%</span>
          </div>
          <ProgressBar value={detail.progress} size="sm" />
        </div>
      </GlassCard>

      {/* Tab Selectors */}
      <div className="flex border-b border-white/5 pb-2 overflow-x-auto whitespace-nowrap scrollbar-none gap-2">
        {[
          { id: 'lessons', label: 'Lessons', icon: BookOpen },
          { id: 'code', label: 'Code Snippets', icon: Code2 },
          { id: 'quiz', label: 'Quiz Board', icon: HelpCircle },
          { id: 'notes', label: 'My Notes', icon: FileText }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div>
        {activeTab === 'lessons' && (
          <GlassCard className="space-y-4">
            <h3 className="text-lg font-bold text-white mb-2">Course syllabus</h3>
            <div className="space-y-2">
              {detail.lessons.map((les, idx) => (
                <div 
                  key={les.id}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border transition-all ${
                    les.completed
                      ? 'bg-emerald-500/[0.02] border-emerald-500/10 text-slate-300'
                      : idx === 7 // Mock current
                        ? 'bg-indigo-500/[0.04] border-indigo-500/30 text-white shadow-md'
                        : 'bg-white/[0.01] border-white/5 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      {les.completed ? (
                        <CheckCircle2 className="text-emerald-500" size={18} />
                      ) : idx === 7 ? (
                        <Play className="text-indigo-400 animate-pulse" size={18} fill="currentColor" />
                      ) : (
                        <Lock className="text-slate-600" size={18} />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-bold">{les.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5 capitalize">{les.type} Lesson</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-slate-500">{les.duration}</span>
                    {idx === 7 && (
                      <Button size="sm" className="px-3 py-1">
                        Resume
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {activeTab === 'code' && (
          <GlassCard className="space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-bold text-white">Reference Script</h3>
              <Button size="sm" variant="secondary" onClick={handleCopyCode} className="gap-1.5 flex items-center">
                <Copy size={14} /> Copy Code
              </Button>
            </div>
            <div className="relative">
              <pre className="bg-black/40 border border-white/5 rounded-xl p-4 overflow-x-auto text-sm font-mono text-cyan-400">
                <code>{detail.codeSnippet}</code>
              </pre>
            </div>
          </GlassCard>
        )}

        {activeTab === 'quiz' && (
          <GlassCard className="space-y-6">
            <h3 className="text-lg font-bold text-white mb-2">Verify Knowledge</h3>
            <div className="space-y-6">
              {detail.quizQuestions.map((q, qIdx) => (
                <div key={qIdx} className="space-y-3">
                  <h4 className="text-sm font-semibold text-slate-200">
                    {qIdx + 1}. {q.question}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = quizAnswers[qIdx] === oIdx;
                      const isCorrect = q.correct === oIdx;
                      let bgClass = 'bg-white/5 border-white/10 text-slate-300';
                      
                      if (quizSubmitted) {
                        if (isSelected && isCorrect) bgClass = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300';
                        else if (isSelected && !isCorrect) bgClass = 'bg-rose-500/20 border-rose-500/40 text-rose-300';
                        else if (isCorrect) bgClass = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300';
                      } else if (isSelected) {
                        bgClass = 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300';
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={quizSubmitted}
                          onClick={() => handleQuizAnswer(qIdx, oIdx)}
                          className={`p-3.5 rounded-xl border text-left text-sm transition-all flex items-center justify-between ${
                            !quizSubmitted && 'hover:bg-white/8 hover:border-white/20'
                          } ${bgClass}`}
                        >
                          <span>{opt}</span>
                          {quizSubmitted && isCorrect && <Check size={16} className="text-emerald-500" />}
                          {quizSubmitted && isSelected && !isCorrect && <X size={16} className="text-rose-500" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex gap-4 pt-4 border-t border-white/5">
              {!quizSubmitted ? (
                <Button onClick={handleQuizSubmit} className="px-6 py-2.5">
                  Submit Answers
                </Button>
              ) : (
                <Button onClick={handleQuizReset} variant="secondary" className="px-6 py-2.5">
                  Retake Quiz
                </Button>
              )}
            </div>
          </GlassCard>
        )}

        {activeTab === 'notes' && (
          <GlassCard className="space-y-4">
            <h3 className="text-lg font-bold text-white mb-2">Lesson Scribbles</h3>
            <textarea
              className="w-full h-48 bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all text-sm resize-none leading-relaxed"
              placeholder="Jot down notes, code ideas, key variables, or bugs you encounter in Roblox Studio..."
              value={userNotes}
              onChange={(e) => setUserNotes(e.target.value)}
            />
            <div className="flex justify-end pt-2">
              <Button size="sm" onClick={() => {
                toast.success('Notes saved to browser storage (mock)!');
              }} className="gap-1.5 flex items-center">
                <PenSquare size={14} /> Save Notes
              </Button>
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
