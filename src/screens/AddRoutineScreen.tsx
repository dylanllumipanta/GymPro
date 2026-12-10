import React, { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useRoutines } from '../context/RoutineContext';
import type { RootStackParamList } from '../types/navigation';

type ScreenRoute = RouteProp<RootStackParamList, 'AddRoutine'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function AddRoutineScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<ScreenRoute>();
  const routineId = route.params?.id;
  const { routines, addRoutine, updateRoutine } = useRoutines();
  const [name, setName] = useState('');
  const [muscleGroup, setMuscleGroup] = useState('');
  const [duration, setDuration] = useState('');

  useEffect(() => {
    if (!routineId) {
      setName('');
      setMuscleGroup('');
      setDuration('');
      return;
    }
    const routine = routines.find(item => item.id === routineId);
    if (!routine) {
      Alert.alert('Rutina no encontrada', 'No se pudo cargar esta rutina.');
      navigation.goBack();
      return;
    }
    setName(routine.name);
    setMuscleGroup(routine.muscleGroup);
    setDuration(String(routine.duration));
  }, [routineId, routines, navigation]);

  const handleSave = () => {
    const cleanName = name.trim();
    const cleanGroup = muscleGroup.trim();
    const parsedDuration = Number.parseFloat(duration.replace(',', '.'));
    if (!cleanName || !cleanGroup || !duration.trim()) {
      Alert.alert('Campos incompletos', 'Completa los tres campos.');
      return;
    }
    if (!Number.isFinite(parsedDuration) || parsedDuration <= 0) {
      Alert.alert('Duración inválida', 'Ingresa un número mayor que cero.');
      return;
    }
    const data = { name: cleanName, muscleGroup: cleanGroup, duration: parsedDuration };
    if (routineId) updateRoutine(routineId, data);
    else addRoutine(data);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>{routineId ? 'Editar rutina' : 'Crear rutina'}</Text>
          <Text style={styles.subtitle}>Completa la información de tu entrenamiento.</Text>
          <Text style={styles.label}>Nombre</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Ej. Pecho y tríceps" maxLength={60} />
          <Text style={styles.label}>Grupo muscular</Text>
          <TextInput style={styles.input} value={muscleGroup} onChangeText={setMuscleGroup} placeholder="Ej. Pecho, tríceps" maxLength={60} />
          <Text style={styles.label}>Duración (minutos)</Text>
          <TextInput style={styles.input} value={duration} onChangeText={setDuration} placeholder="Ej. 45" keyboardType="decimal-pad" />
          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Guardar rutina</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F3F4F6' },
  flex: { flex: 1 },
  container: { padding: 22, paddingBottom: 40 },
  title: { fontSize: 27, fontWeight: '800', color: '#111827' },
  subtitle: { fontSize: 14, color: '#64748B', marginTop: 6, marginBottom: 22 },
  label: { fontSize: 14, fontWeight: '700', color: '#334155', marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, paddingHorizontal: 15, paddingVertical: 14, fontSize: 16, color: '#111827' },
  button: { backgroundColor: '#2563EB', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 30 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});