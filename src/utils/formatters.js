/**
 * Utility formatting functions for the RobRangers platform.
 */

/** Format a number with commas (e.g., 1234 → "1,234") */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString('en-US');
};

/** Format XP with suffix (e.g., 1500 → "1.5K XP") */
export const formatXP = (xp) => {
  if (xp >= 1000000) return `${(xp / 1000000).toFixed(1)}M XP`;
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}K XP`;
  return `${xp} XP`;
};

/** Format a date string to relative time (e.g., "2 days ago") */
export const formatRelativeTime = (dateStr) => {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

/** Format duration in hours to readable string */
export const formatDuration = (hours) => {
  if (hours < 1) return `${Math.round(hours * 60)} min`;
  if (hours === 1) return '1 hour';
  return `${hours} hours`;
};

/** Calculate level from XP */
export const getLevelFromXP = (xp) => {
  return Math.floor(xp / 500) + 1;
};

/** Calculate progress percentage to next level */
export const getLevelProgress = (xp) => {
  const currentLevelXP = xp % 500;
  return (currentLevelXP / 500) * 100;
};

/** Get difficulty color class */
export const getDifficultyColor = (difficulty) => {
  const colors = {
    'Easy': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    'Beginner': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    'Medium': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    'Intermediate': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    'Hard': 'text-red-400 bg-red-400/10 border-red-400/20',
    'Advanced': 'text-red-400 bg-red-400/10 border-red-400/20',
  };
  return colors[difficulty] || 'text-slate-400 bg-slate-400/10 border-slate-400/20';
};

/** Get status color class */
export const getStatusColor = (status) => {
  const colors = {
    'completed': 'text-emerald-400 bg-emerald-400/10',
    'in-progress': 'text-amber-400 bg-amber-400/10',
    'locked': 'text-slate-500 bg-slate-500/10',
    'available': 'text-cyan-400 bg-cyan-400/10',
  };
  return colors[status] || 'text-slate-400 bg-slate-400/10';
};

/** Truncate text with ellipsis */
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

/** Generate initials from a username */
export const getInitials = (name) => {
  if (!name) return '?';
  return name
    .split(/(?=[A-Z])|[\s_-]/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/** Generate a deterministic color from a string */
export const stringToColor = (str) => {
  const colors = [
    'bg-indigo-500', 'bg-purple-500', 'bg-cyan-500',
    'bg-amber-500', 'bg-emerald-500', 'bg-rose-500',
    'bg-blue-500', 'bg-violet-500',
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};
