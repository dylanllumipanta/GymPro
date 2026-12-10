import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import ProgressScreen from '../screens/ProgressScreen';
import RoutineListScreen from '../screens/RoutineListScreen';

import type { TabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,

        headerStyle: {
          backgroundColor: '#2563EB',
        },

        headerTintColor: '#FFFFFF',

        headerTitleStyle: {
          fontWeight: 'bold',
        },

        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#9CA3AF',

        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },

        tabBarIcon: ({ color, size }) => {
          const iconName =
            route.name === 'Progress'
              ? 'trending-up-outline'
              : 'barbell-outline';

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          title: 'Progreso',
          tabBarLabel: 'Progreso',
        }}
      />

      <Tab.Screen
        name="Routines"
        component={RoutineListScreen}
        options={{
          title: 'Rutinas',
          tabBarLabel: 'Rutinas',
        }}
      />
    </Tab.Navigator>
  );
}
