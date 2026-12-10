import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Routine = {
  id: string;
  name: string;
  muscleGroup: string;
  duration: number;
  createdAt: string;
};

type RoutineInput = Pick<Routine, 'name' | 'muscleGroup' | 'duration'>;

type RoutineContextValue = {
  routines: Routine[];
  addRoutine: (input: RoutineInput) => void;
  updateRoutine: (id: string, input: RoutineInput) => void;
  deleteRoutine: (id: string) => void;
  getRoutineById: (id: string) => Routine | undefined;
};

const RoutineContext = createContext<RoutineContextValue | undefined>(undefined);

const initialRoutines: Routine[] = [
  {
    id: 'routine-initial-1',
    name: 'Pecho y Tríceps',
    muscleGroup: 'Pecho, tríceps',
    duration: 45,
    createdAt: new Date().toISOString(),
  },
];

export function RoutineProvider({ children }: { children: ReactNode }) {
  const [routines, setRoutines] = useState<Routine[]>(initialRoutines);

  const addRoutine = useCallback((input: RoutineInput) => {
    const newRoutine: Routine = {
      ...input,
      id: `routine-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
    };
    setRoutines(current => [newRoutine, ...current]);
  }, []);

  const updateRoutine = useCallback((id: string, input: RoutineInput) => {
    setRoutines(current =>
      current.map(routine =>
        routine.id === id ? { ...routine, ...input } : routine,
      ),
    );
  }, []);

  const deleteRoutine = useCallback((id: string) => {
    setRoutines(current => current.filter(routine => routine.id !== id));
  }, []);

  const getRoutineById = useCallback(
    (id: string) => routines.find(routine => routine.id === id),
    [routines],
  );

  const value = useMemo(
    () => ({ routines, addRoutine, updateRoutine, deleteRoutine, getRoutineById }),
    [routines, addRoutine, updateRoutine, deleteRoutine, getRoutineById],
  );

  return (
    <RoutineContext.Provider value={value}>
      {children}
    </RoutineContext.Provider>
  );
}

export function useRoutines() {
  const context = useContext(RoutineContext);
  if (!context) {
    throw new Error('useRoutines debe utilizarse dentro de RoutineProvider.');
  }
  return context;
}
