# ⚔️ Aura Focus — Level Up Your Life

A gamified productivity app designed to help you "level up" your life by completing real-world tasks and maintaining deep focus. Turn your goals into quests, track your progress, and watch your power level grow.

## 🎮 Features

- **Quest System**: Create daily tasks and earn +20 XP per completion
- **Focus Timer**: Pomodoro-style 25-minute sessions for +50 XP each
- **Leveling System**: Watch your power grow as you level up
- **Stats Dashboard**: Track total XP, sessions completed, and total focus time
- **Rank Progression**: Climb from Rookie → Hunter → Elite → Shadow Monarch
- **Persistent Progress**: All data saved locally with AsyncStorage

## ⚔️ The Leveling System

**Formula**: `Level = floor(sqrt(XP / 50)) + 1`

| Rank | Level Range |
|------|-------------|
| Rookie | 1-4 |
| Hunter | 5-9 |
| Elite | 10-19 |
| Shadow Monarch | 20+ |

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start the app
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## 🛠️ Tech Stack

- **Framework**: React Native + Expo
- **State Management**: React Context API
- **Styling**: TailwindCSS (NativeWind)
- **Navigation**: React Navigation (Bottom Tabs)
- **Icons**: Lucide React Native
- **Persistence**: AsyncStorage
- **Animations**: React Native Reanimated

## 📁 Project Structure

```
src/
├── screens/
│   ├── Dashboard.js      # Main hub, level display
│   ├── Tasks.js          # Quest management
│   ├── FocusTimer.js     # Pomodoro timer
│   └── Stats.js          # Progress tracking
├── store/
│   └── AuraContext.js    # Global state (XP, level, sessions)
├── components/
│   └── LevelUpAnimation.js # Level up notification
├── navigation/
│   └── TabNavigator.js   # Bottom tab navigation
└── utils/
    └── leveling.js       # Level calculation & ranks
```

## 🎯 Roadmap

**Phase 1: Core Functionality** (Weeks 1-2)
- [x] Fix Focus Timer persistence
- [x] Add Stats screen
- [x] Correct XP formula

**Phase 2: UX & Polish** (Weeks 3-4)
- [ ] Improve animations
- [ ] Theme support
- [ ] Sound & haptics

**Phase 3: Gamification** (Weeks 5-6)
- [ ] Streak multipliers
- [ ] Achievement system
- [ ] Unlock system

**Phase 4: Advanced Features** (Weeks 7+)
- [ ] Social features
- [ ] Cloud sync
- [ ] AI coach

## 🤝 Contributing

Solo project for now. Feel free to fork and submit PRs!

## 📜 License

MIT

---

**Start your training. The system awaits.** ⚔️
