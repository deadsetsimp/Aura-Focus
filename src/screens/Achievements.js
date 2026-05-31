import React from 'react';
import { View, Text, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAura } from '../store/AuraContext';
import { ACHIEVEMENTS, getUnlockedAchievements, getProgress } from '../utils/achievements';

export default function Achievements() {
  const { totalXp, currentLevel, totalQuests, totalSessions, currentStreak } = useAura();

  const stats = {
    totalXp,
    currentLevel,
    totalQuests,
    totalSessions,
    currentStreak,
  };

  const unlockedIds = new Set(getUnlockedAchievements(stats).map(a => a.id));
  const unlockedCount = unlockedIds.size;

  const renderAchievement = ({ item }) => {
    const isUnlocked = unlockedIds.has(item.id);
    const progress = getProgress(item, stats);

    return (
      <View className={`rounded-2xl p-4 mb-3 border ${isUnlocked ? 'bg-card border-primary/20' : 'bg-zinc-900/30 border-zinc-800'}`}>
        <View className="flex-row items-start gap-3">
          <View className={`w-12 h-12 rounded-xl items-center justify-center ${isUnlocked ? 'bg-primary/20' : 'bg-zinc-800'}`}>
            <Text className="text-2xl">{item.icon}</Text>
          </View>

          <View className="flex-1">
            <Text className={`font-bold text-base ${isUnlocked ? 'text-white' : 'text-zinc-500'}`}>
              {item.title}
            </Text>
            <Text className={`text-xs mt-1 ${isUnlocked ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {item.description}
            </Text>

            {!isUnlocked && progress && (
              <View className="mt-2">
                <View className="h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                  <View
                    className="h-full bg-primary/50"
                    style={{ width: `${Math.min((progress.current / progress.max) * 100, 100)}%` }}
                  />
                </View>
                <Text className="text-zinc-600 text-xs mt-1">
                  {progress.current} / {progress.max}
                </Text>
              </View>
            )}

            {isUnlocked && (
              <Text className="text-primary text-xs font-semibold mt-2">✓ Unlocked</Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} className="p-6">
        
        {/* Header */}
        <View className="mb-8">
          <Text className="text-zinc-500 text-xs uppercase tracking-widest font-medium mb-1">System Achievements</Text>
          <Text className="text-white text-3xl font-bold">
            {unlockedCount} / {ACHIEVEMENTS.length}
          </Text>
          <Text className="text-zinc-400 text-sm mt-2">
            {Math.round((unlockedCount / ACHIEVEMENTS.length) * 100)}% completion
          </Text>
        </View>

        {/* Progress Bar */}
        <View className="bg-card border border-primary/20 rounded-2xl p-4 mb-8">
          <View className="h-3 bg-zinc-800 rounded-full overflow-hidden">
            <View
              className="h-full bg-primary"
              style={{ width: `${Math.round((unlockedCount / ACHIEVEMENTS.length) * 100)}%` }}
            />
          </View>
          <Text className="text-zinc-400 text-xs mt-3 text-center">
            Keep leveling up to unlock more achievements!
          </Text>
        </View>

        {/* Achievements List */}
        <FlatList
          data={ACHIEVEMENTS}
          keyExtractor={(item) => item.id}
          renderItem={renderAchievement}
          scrollEnabled={false}
        />

      </ScrollView>
    </SafeAreaView>
  );
}
