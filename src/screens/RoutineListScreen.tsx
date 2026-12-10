import React from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useRoutines, type Routine } from '../context/RoutineContext';
import type { RootStackParamList } from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function RoutineListScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { routines, deleteRoutine } = useRoutines();

  const confirmDelete = (routine: Routine) => {
    Alert.alert('Eliminar rutina', `¿Seguro que deseas eliminar "${routine.name}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => deleteRoutine(routine.id) },
    ]);
  };

  const renderRoutine = ({ item }: { item: Routine }) => (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.muscles}>{item.muscleGroup}</Text>
        <Text style={styles.duration}>{item.duration} mins</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity accessibilityLabel="Ver detalles" onPress={() => navigation.navigate('RoutineDetail', { id: item.id })} style={styles.action}>
          <Ionicons name="eye-outline" size={21} color="#2563EB" />
        </TouchableOpacity>
        <TouchableOpacity accessibilityLabel="Editar rutina" onPress={() => navigation.navigate('AddRoutine', { id: item.id })} style={styles.action}>
          <Ionicons name="pencil-outline" size={20} color="#D97706" />
        </TouchableOpacity>
        <TouchableOpacity accessibilityLabel="Eliminar rutina" onPress={() => confirmDelete(item)} style={styles.action}>
          <Ionicons name="trash-outline" size={20} color="#DC2626" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <View style={styles.heading}>
        <Text style={styles.title}>Mis rutinas</Text>
        <Text style={styles.subtitle}>Administra tus entrenamientos y grupos musculares.</Text>
      </View>
      <FlatList
        data={routines}
        keyExtractor={item => item.id}
        renderItem={renderRoutine}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="barbell-outline" size={48} color="#94A3B8" />
            <Text style={styles.emptyTitle}>Todavía no tienes rutinas</Text>
            <Text style={styles.subtitle}>Presiona + para crear tu primer entrenamiento.</Text>
          </View>
        }
      />
      <TouchableOpacity accessibilityLabel="Crear rutina" style={styles.fab} onPress={() => navigation.navigate('AddRoutine')}>
        <Ionicons name="add" size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  heading: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 8 },
  title: { fontSize: 27, fontWeight: '800', color: '#111827' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 5 },
  list: { padding: 16, paddingBottom: 100, flexGrow: 1 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', elevation: 2 },
  info: { flex: 1, paddingRight: 8 },
  name: { fontSize: 17, fontWeight: '700', color: '#111827' },
  muscles: { fontSize: 14, color: '#64748B', marginTop: 5 },
  duration: { fontSize: 13, color: '#64748B', marginTop: 8 },
  actions: { flexDirection: 'row', alignItems: 'center' },
  action: { width: 35, height: 40, alignItems: 'center', justifyContent: 'center' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#334155', marginTop: 14 },
  fab: { position: 'absolute', right: 22, bottom: 22, width: 58, height: 58, borderRadius: 29, backgroundColor: '#2563EB', alignItems: 'center', justifyContent: 'center', elevation: 5 },
});