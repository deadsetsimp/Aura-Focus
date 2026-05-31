import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LayoutDashboard, CheckSquare, Timer, BarChart3, Trophy } from 'lucide-react-native';

import Dashboard from '../screens/Dashboard';
import Tasks from '../screens/Tasks';
import FocusTimer from '../screens/FocusTimer';
import Stats from '../screens/Stats';
import Achievements from '../screens/Achievements';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { 
          backgroundColor: '#09090b',
          borderTopColor: '#1e1e24',
          height: 65,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#8b5cf6',
        tabBarInactiveTintColor: '#4b5563',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={Dashboard}
        options={{ 
          tabBarLabel: 'Hub',
          tabBarIcon: ({ color }) => <LayoutDashboard color={color} size={22} /> 
        }}
      />

      <Tab.Screen 
        name="Tasks" 
        component={Tasks}
        options={{ 
          tabBarLabel: 'Quests',
          tabBarIcon: ({ color }) => <CheckSquare color={color} size={22} /> 
        }}
      />

      <Tab.Screen 
        name="Focus" 
        component={FocusTimer}
        options={{ 
          tabBarLabel: 'Focus',
          tabBarIcon: ({ color }) => <Timer color={color} size={22} /> 
        }}
      />

      <Tab.Screen 
        name="Stats" 
        component={Stats}
        options={{ 
          tabBarLabel: 'Stats',
          tabBarIcon: ({ color }) => <BarChart3 color={color} size={22} /> 
        }}
      />

      <Tab.Screen 
        name="Achievements" 
        component={Achievements}
        options={{ 
          tabBarLabel: 'Rewards',
          tabBarIcon: ({ color }) => <Trophy color={color} size={22} /> 
        }}
      />
    </Tab.Navigator>
  );
}
