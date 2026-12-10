import React from 'react';

import {
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useNavigation } from '@react-navigation/native';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../types/navigation';

type NavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

export default function RoutineListScreen() {

  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>

      <Ionicons
        name="barbell-outline"
        size={65}
        color="#2563EB"
      />

      <Text style={styles.title}>
        Mis Rutinas
      </Text>

      <Text style={styles.subtitle}>
        Selecciona una rutina para visualizar sus detalles.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ChestDetail')}
      >

        <Ionicons
          name="fitness-outline"
          size={22}
          color="#FFFFFF"
        />

        <Text style={styles.buttonText}>
          Ver Rutina de Pecho
        </Text>

      </TouchableOpacity>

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
    color: '#111827',
    marginTop: 15,
  },

  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 10,
    textAlign: 'center',
    marginBottom: 30,
  },

  button: {
    flexDirection: 'row',
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    gap: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
