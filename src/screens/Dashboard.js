import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getRank } from '../utils/leveling';
import { useAura } from '../store/AuraContext';

export default function Dashboard() {
  const { currentLevel, xpProgress, currentStreak, streakMultiplier, totalXp } = useAura();
  const currentRank = getRank(currentLevel);

  return (
    <SafeAreaView className="flex-1 bg-background p-6">
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header Section */}
        <View className="mb-8">
          <Text className="text-zinc-500 text-sm font-medium uppercase tracking-widest">System Sync Active</Text>
          <Text className="text-white text-3xl font-bold">{currentRank}</Text>
        </View>

        {/* Level Card */}
        <View className="bg-card border border-primary/20 rounded-3xl p-6 mb-6 shadow-lg shadow-primary/10">
          <View className="flex-row justify-between items-end mb-4">
            <View>
              <Text className="text-primary font-bold text-lg">Level {currentLevel}</Text>
              <Text className="text-zinc-400 text-xs">Progress to next level</Text>
            </View>
            <Text className="text-accent text-xs font-semibold uppercase tracking-wider">Rank: {currentRank}</Text>
          </View>
          
          <View className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
            <View 
              className="h-full bg-primary" 
              style={{ width: `${Math.max(3, xpProgress)}%` }} 
            />
          </View>
          
          <Text className="text-zinc-400 text-xs mt-2">
            {totalXp} XP
          </Text>
        </View>

        {/* Streak Card */}
        {currentStreak > 0 && (
          <View className="bg-card border border-accent/30 rounded-3xl p-6 mb-6">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-accent font-bold text-lg">🔥 {currentStreak}-Day Streak</Text>
                <Text className="text-zinc-400 text-xs">Keep the momentum going!</Text>
              </View>
              {streakMultiplier > 1 && (
                <View className="bg-accent/20 border border-accent px-3 py-1 rounded-full">
                  <Text className="text-accent font-bold text-sm">{streakMultiplier.toFixed(1)}x XP</Text>
                </View>
              )}
            </View>
          </View>
        )}

        {/* Daily Quote Section */}
        <View className="bg-zinc-900/50 border-l-4 border-primary p-4 rounded-r-xl">
          <Text className="text-zinc-300 italic text-sm">
            "Arise. Today's training determines tomorrow's dominance."
          </Text>
          <Text className="text-primary text-xs mt-2 font-bold">— System Directive</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
