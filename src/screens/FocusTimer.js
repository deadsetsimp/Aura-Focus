import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { Play, Pause, RotateCcw } from 'lucide-react-native';
import { useAura } from '../store/AuraContext';

const TIMER_PRESETS = [15, 20, 25, 30, 45];

export default function FocusTimer() {
  const [selectedDuration, setSelectedDuration] = useState(25);
  const [seconds, setSeconds] = useState(selectedDuration * 60);
  const [isActive, setIsActive] = useState(false);
  const { addFocusSession, streakMultiplier } = useAura();

  useEffect(() => {
    let interval = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds(s => s - 1), 1000);
    } else if (seconds === 0 && isActive) {
      setIsActive(false);
      handleSessionComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const handleSessionComplete = async () => {
    await addFocusSession(selectedDuration);
    Alert.alert(
      "Focus Complete!", 
      `+${Math.floor(50 * streakMultiplier)} XP Gained (${streakMultiplier.toFixed(1)}x multiplier)`,
      [{ text: "Arise" }]
    );
    setSeconds(selectedDuration * 60);
  };

  const changeDuration = (minutes) => {
    if (!isActive) {
      setSelectedDuration(minutes);
      setSeconds(minutes * 60);
    }
  };

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1 items-center justify-center p-6">
        
        {/* Timer Display */}
        <View className="w-72 h-72 rounded-full border-4 border-primary items-center justify-center mb-8 shadow-2xl shadow-primary/30 bg-card/40">
          <Text className="text-white text-6xl font-black tracking-tighter">
            {formatTime(seconds)}
          </Text>
          <Text className="text-primary mt-2 uppercase tracking-widest font-bold text-xs">
            {isActive ? 'Aura Channeling' : 'System Idle'}
          </Text>
          {streakMultiplier > 1 && (
            <Text className="text-accent mt-3 font-bold text-sm">
              🔥 {streakMultiplier.toFixed(1)}x Multiplier
            </Text>
          )}
        </View>

        {/* Preset Duration Buttons */}
        <View className="w-full mb-8">
          <Text className="text-zinc-400 text-xs uppercase tracking-wider mb-3">Select Duration</Text>
          <View className="flex-row gap-2 justify-center flex-wrap">
            {TIMER_PRESETS.map((duration) => (
              <TouchableOpacity
                key={duration}
                onPress={() => changeDuration(duration)}
                disabled={isActive}
                className={`px-4 py-2 rounded-full border ${
                  selectedDuration === duration
                    ? 'bg-primary border-primary'
                    : 'bg-zinc-900 border-zinc-800'
                } ${isActive ? 'opacity-50' : ''}`}
              >
                <Text className={`font-semibold text-sm ${selectedDuration === duration ? 'text-white' : 'text-zinc-400'}`}>
                  {duration}m
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Control Buttons */}
        <View className="flex-row items-center space-x-6">
          <TouchableOpacity 
            onPress={() => {
              setIsActive(false);
              setSeconds(selectedDuration * 60);
            }}
            className="bg-zinc-900 border border-zinc-800 w-14 h-14 rounded-full items-center justify-center"
          >
            <RotateCcw color="#a1a1aa" size={20} />
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => setIsActive(!isActive)}
            className="bg-primary w-20 h-20 rounded-full items-center justify-center shadow-lg shadow-primary/40"
          >
            {isActive ? <Pause color="white" size={28} /> : <Play color="white" size={28} fill="white" />}
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}
