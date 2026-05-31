import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { calculateLevel } from '../utils/leveling';

const AuraContext = createContext();

export const AuraProvider = ({ children }) => {
  const [totalXp, setTotalXp] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [isLevelingUp, setIsLevelingUp] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [quests, setQuests] = useState([]);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [lastFocusDate, setLastFocusDate] = useState(null);
  const [streakMultiplier, setStreakMultiplier] = useState(1);

  useEffect(() => {
    loadProgression();
  }, []);

  const loadProgression = async () => {
    try {
      const [savedXp, savedSessions, savedQuests, savedStreak, savedLastDate] = await Promise.all([
        AsyncStorage.getItem('@total_xp'),
        AsyncStorage.getItem('@focus_sessions'),
        AsyncStorage.getItem('@total_quests'),
        AsyncStorage.getItem('@current_streak'),
        AsyncStorage.getItem('@last_focus_date'),
      ]);

      if (savedXp) {
        const xpInt = parseInt(savedXp, 10);
        setTotalXp(xpInt);
        setCurrentLevel(calculateLevel(xpInt));
      }

      if (savedSessions) {
        setSessions(JSON.parse(savedSessions));
      }

      if (savedQuests) {
        setQuests(JSON.parse(savedQuests));
      }

      if (savedStreak) {
        const streak = parseInt(savedStreak, 10);
        setCurrentStreak(streak);
        setStreakMultiplier(streak >= 3 ? 1 + (streak - 3) * 0.1 : 1);
      }

      if (savedLastDate) {
        setLastFocusDate(savedLastDate);
      }
    } catch (error) {
      console.error("Failed to load progression.", error);
    }
  };

  const updateStreak = async () => {
    const today = new Date().toDateString();
    const lastDate = lastFocusDate ? new Date(lastFocusDate).toDateString() : null;

    if (lastDate === today) {
      return; // Already focused today
    }

    const yesterday = new Date(Date.now() - 86400000).toDateString();
    let newStreak = lastDate === yesterday ? currentStreak + 1 : 1;

    setCurrentStreak(newStreak);
    setLastFocusDate(today);
    const multiplier = newStreak >= 3 ? 1 + (newStreak - 3) * 0.1 : 1;
    setStreakMultiplier(multiplier);

    await AsyncStorage.setItem('@current_streak', newStreak.toString());
    await AsyncStorage.setItem('@last_focus_date', today);
  };

  const awardXp = async (amount) => {
    const xpWithMultiplier = Math.floor(amount * streakMultiplier);

    try {
      const newXp = totalXp + xpWithMultiplier;
      setTotalXp(newXp);
      await AsyncStorage.setItem('@total_xp', newXp.toString());

      const targetLevel = calculateLevel(newXp);
      if (targetLevel > currentLevel) {
        setCurrentLevel(targetLevel);
        setIsLevelingUp(true);
      }
    } catch (error) {
      console.error("Failed to sync XP.", error);
    }
  };

  const addFocusSession = async (durationMinutes) => {
    try {
      await updateStreak();

      const newSession = {
        id: Date.now().toString(),
        duration: durationMinutes,
        timestamp: new Date().toISOString(),
        xpEarned: 50,
        streakMultiplier,
      };

      const updatedSessions = [...sessions, newSession];
      setSessions(updatedSessions);
      await AsyncStorage.setItem('@focus_sessions', JSON.stringify(updatedSessions));

      await awardXp(50);
    } catch (error) {
      console.error("Failed to save focus session.", error);
    }
  };

  const completeQuest = async (questCount) => {
    try {
      const updatedQuests = questCount;
      setQuests(updatedQuests);
      await AsyncStorage.setItem('@total_quests', updatedQuests.toString());
      await awardXp(20);
    } catch (error) {
      console.error("Failed to complete quest.", error);
    }
  };

  // Calculate progress using correct sqrt formula
  const xpForCurrentLevel = (currentLevel - 1) ** 2 * 50;
  const xpForNextLevel = currentLevel ** 2 * 50;
  const xpProgress = ((totalXp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;

  const value = {
    totalXp,
    currentLevel,
    isLevelingUp,
    setIsLevelingUp,
    awardXp,
    addFocusSession,
    completeQuest,
    sessions,
    totalQuests: quests.length || 0,
    totalSessions: sessions.length,
    currentStreak,
    streakMultiplier,
    xpProgress: Math.max(0, Math.min(xpProgress, 100))
  };

  return <AuraContext.Provider value={value}>{children}</AuraContext.Provider>;
};

export const useAura = () => {
  const context = useContext(AuraContext);
  if (!context) {
    throw new Error('useAura must be used within an AuraProvider');
  }
  return context;
};
