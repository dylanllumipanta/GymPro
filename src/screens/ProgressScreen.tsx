import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ProgressScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Ionicons
        name="trending-up-outline"
        size={65}
        color="#16A34A"
      />

      <Text style={styles.title}>Mi Progreso</Text>

      <Text style={styles.subtitle}>
        Aquí podrás visualizar tu progreso de entrenamiento.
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
    padding: 20,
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
    textAlign: 'center',
  },
});
