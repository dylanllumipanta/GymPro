import 'react-native-gesture-handler';

import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DrawerNavigator from './src/navigators/DrawerNavigator';
import RoutineDetailScreen from './src/screens/RoutineDetailScreen';
import AddRoutineScreen from './src/screens/AddRoutineScreen';
import { RoutineProvider } from './src/context/RoutineContext';
import type { RootStackParamList } from './src/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <RoutineProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Main" component={DrawerNavigator} />
            <Stack.Screen
              name="RoutineDetail"
              component={RoutineDetailScreen}
              options={{
                headerShown: true,
                title: 'Detalle de rutina',
                headerStyle: { backgroundColor: '#2563EB' },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: { fontWeight: 'bold' },
              }}
            />
            <Stack.Screen
              name="AddRoutine"
              component={AddRoutineScreen}
              options={({ route }) => ({
                headerShown: true,
                title: route.params?.id ? 'Editar rutina' : 'Nueva rutina',
                headerStyle: { backgroundColor: '#2563EB' },
                headerTintColor: '#FFFFFF',
                headerTitleStyle: { fontWeight: 'bold' },
              })}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </RoutineProvider>
    </GestureHandlerRootView>
  );
}