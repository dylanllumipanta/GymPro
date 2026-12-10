import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Progress: undefined;
  Routines: undefined;
};

export type DrawerParamList = {
  Training: NavigatorScreenParams<TabParamList>;
  Settings: undefined;
};

export type RootStackParamList = {
  Main: undefined;
  RoutineDetail: { id: string };
  AddRoutine: { id?: string } | undefined;
};