import React from 'react';

import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

import SettingsScreen from '../screens/SettingsScreen';
import TabNavigator from './TabNavigator';

import type { DrawerParamList } from '../types/navigation';

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,

        headerStyle: {
          backgroundColor: '#2563EB',
        },

        headerTintColor: '#FFFFFF',

        headerTitleStyle: {
          fontWeight: 'bold',
        },

        drawerActiveTintColor: '#2563EB',
        drawerInactiveTintColor: '#374151',

        drawerLabelStyle: {
          fontSize: 15,
          fontWeight: '600',
        },

        drawerIcon: ({ color, size }) => {
          const iconName =
            route.name === 'Settings'
              ? 'settings-outline'
              : 'fitness-outline';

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
      <Drawer.Screen
        name="Training"
        component={TabNavigator}
        options={{
          title: 'Mi Entrenamiento',
          drawerLabel: 'Mi Entrenamiento',
        }}
      />

      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Configuración',
          drawerLabel: 'Configuración',
        }}
      />
    </Drawer.Navigator>
  );
}
