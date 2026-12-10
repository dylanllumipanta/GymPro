import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ChestDetailScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Ionicons
        name="barbell"
        size={75}
        color="#2563EB"
      />

      <Text style={styles.title}>
        Rutina de Pecho
      </Text>

      <Text style={styles.subtitle}>
        Detalles del entrenamiento
      </Text>

      <View style={styles.card}>
        <Text style={styles.exercise}>
          1. Press de banca
        </Text>

        <Text style={styles.exercise}>
          2. Press inclinado
        </Text>

        <Text style={styles.exercise}>
          3. Aperturas con mancuernas
        </Text>

        <Text style={styles.exercise}>
          4. Flexiones
        </Text>
      </View>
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
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#111827',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginVertical: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },
  exercise: {
    fontSize: 17,
    color: '#374151',
    marginVertical: 12,
  },
});
