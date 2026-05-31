export const ACHIEVEMENTS = [
  {
    id: 'first-quest',
    title: 'Quest Starter',
    description: 'Complete your first quest',
    icon: '📋',
    condition: (stats) => stats.totalQuests >= 1,
  },
  {
    id: 'first-focus',
    title: 'Focus Initiate',
    description: 'Complete your first focus session',
    icon: '⏱️',
    condition: (stats) => stats.totalSessions >= 1,
  },
  {
    id: 'hundred-xp',
    title: 'Century',
    description: 'Earn 100 total XP',
    icon: '⚡',
    condition: (stats) => stats.totalXp >= 100,
  },
  {
    id: 'five-day-streak',
    title: 'On Fire',
    description: 'Maintain a 5-day focus streak',
    icon: '🔥',
    condition: (stats) => stats.currentStreak >= 5,
  },
  {
    id: 'ten-quests',
    title: 'Quest Master',
    description: 'Complete 10 quests',
    icon: '⚔️',
    condition: (stats) => stats.totalQuests >= 10,
  },
  {
    id: 'ten-sessions',
    title: 'Focus Warrior',
    description: 'Complete 10 focus sessions',
    icon: '🎯',
    condition: (stats) => stats.totalSessions >= 10,
  },
  {
    id: 'hunter-rank',
    title: 'Hunter Ascends',
    description: 'Reach Hunter rank (Level 5)',
    icon: '🐺',
    condition: (stats) => stats.currentLevel >= 5,
  },
  {
    id: 'elite-rank',
    title: 'Elite Ascends',
    description: 'Reach Elite rank (Level 10)',
    icon: '👑',
    condition: (stats) => stats.currentLevel >= 10,
  },
  {
    id: 'shadow-monarch',
    title: 'Shadow Monarch',
    description: 'Reach Shadow Monarch rank (Level 20)',
    icon: '👹',
    condition: (stats) => stats.currentLevel >= 20,
  },
  {
    id: 'thousand-xp',
    title: 'Legend',
    description: 'Earn 1000 total XP',
    icon: '💎',
    condition: (stats) => stats.totalXp >= 1000,
  },
];

export const getUnlockedAchievements = (stats) => {
  return ACHIEVEMENTS.filter(achievement => achievement.condition(stats));
};

export const getProgress = (achievement, stats) => {
  // Extract numeric values from condition for progress bars
  if (achievement.id === 'five-day-streak') {
    return { current: stats.currentStreak, max: 5 };
  }
  if (achievement.id === 'ten-quests') {
    return { current: stats.totalQuests, max: 10 };
  }
  if (achievement.id === 'ten-sessions') {
    return { current: stats.totalSessions, max: 10 };
  }
  if (achievement.id === 'hundred-xp') {
    return { current: Math.min(stats.totalXp, 100), max: 100 };
  }
  if (achievement.id === 'thousand-xp') {
    return { current: Math.min(stats.totalXp, 1000), max: 1000 };
  }
  if (achievement.id === 'hunter-rank') {
    return { current: Math.min(stats.currentLevel, 5), max: 5 };
  }
  if (achievement.id === 'elite-rank') {
    return { current: Math.min(stats.currentLevel, 10), max: 10 };
  }
  if (achievement.id === 'shadow-monarch') {
    return { current: Math.min(stats.currentLevel, 20), max: 20 };
  }
  return { current: 1, max: 1 };
};
