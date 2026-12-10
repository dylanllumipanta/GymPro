import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, type RouteProp } from '@react-navigation/native';
import { useRoutines } from '../context/RoutineContext';
import type { RootStackParamList } from '../types/navigation';

type ScreenRoute = RouteProp<RootStackParamList, 'RoutineDetail'>;

export default function RoutineDetailScreen() {
  const route = useRoute<ScreenRoute>();
  const { getRoutineById } = useRoutines();
  const routine = getRoutineById(route.params.id);

  if (!routine) {
    return (
      <SafeAreaView style={styles.container}>
        <Ionicons name="alert-circle-outline" size={54} color="#DC2626" />
        <Text style={styles.title}>Rutina no encontrada</Text>
      </SafeAreaView>
    );
  }

  const createdDate = new Date(routine.createdAt).toLocaleString('es-EC', {
    dateStyle: 'long',
    timeStyle: 'short',
  });

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.iconCircle}><Ionicons name="barbell" size={48} color="#2563EB" /></View>
      <Text style={styles.title}>{routine.name}</Text>
      <Text style={styles.subtitle}>Información de tu entrenamiento</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons name="body-outline" size={22} color="#2563EB" />
          <View style={styles.detail}><Text style={styles.label}>Grupo muscular</Text><Text style={styles.value}>{routine.muscleGroup}</Text></View>
        </View>
        <View style={styles.separator} />
        <View style={styles.row}>
          <Ionicons name="time-outline" size={22} color="#2563EB" />
          <View style={styles.detail}><Text style={styles.label}>Duración</Text><Text style={styles.value}>{routine.duration} minutos</Text></View>
        </View>
        <View style={styles.separator} />
        <View style={styles.row}>
          <Ionicons name="calendar-outline" size={22} color="#2563EB" />
          <View style={styles.detail}><Text style={styles.label}>Fecha de creación</Text><Text style={styles.value}>{createdDate}</Text></View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', padding: 22 },
  iconCircle: { width: 92, height: 92, borderRadius: 46, backgroundColor: '#DBEAFE', alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  title: { fontSize: 27, fontWeight: '800', color: '#111827', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 7, marginBottom: 24 },
  card: { width: '100%', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, elevation: 3 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  detail: { marginLeft: 14, flex: 1 },
  label: { fontSize: 13, color: '#64748B' },
  value: { fontSize: 17, fontWeight: '700', color: '#1E293B', marginTop: 3 },
  separator: { height: 1, backgroundColor: '#E2E8F0', marginVertical: 7 },
});