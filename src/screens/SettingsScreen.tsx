import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Ionicons
        name="settings-outline"
        size={65}
        color="#2563EB"
      />

      <Text style={styles.title}>
        Configuración
      </Text>

      <Text style={styles.subtitle}>
        Bienvenido a la configuración de GymPro
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#111827',
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 10,
  },
});
