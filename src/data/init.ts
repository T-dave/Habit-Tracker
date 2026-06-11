import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

const TASKS_KEY = '@tasks';
const DONE_KEY = '@done';

export type TaskProps = {
  id: number;
  task: string;
  detail: string;
};

const initialTasks: TaskProps[] = [
  {
    id: 1,
    task: 'Drink Water',
    detail: '8 glasses a day',
  },
  {
    id: 2,
    task: 'Exercise',
    detail: '30 Minutes',
  },
  {
    id: 3,
    task: 'Read a book',
    detail: '20 Minutes',
  },
];

export const initializeTasks = async () => {
  const existingTasks = await AsyncStorage.getItem(TASKS_KEY);

  if (!existingTasks) {
    await AsyncStorage.setItem(
      TASKS_KEY,
      JSON.stringify(initialTasks)
    );
  }
};

export const getTasks = async (): Promise<TaskProps[]> => {
  const data = await AsyncStorage.getItem(TASKS_KEY);

  return data ? JSON.parse(data) : [];
};

export const getDone = async (): Promise<number[]> => {
  const data = await AsyncStorage.getItem(DONE_KEY);

  return data ? JSON.parse(data) : [];
};

export const addTask = async (
  task: string,
  detail: string
) => {
  const tasks = await getTasks();

  const newTask: TaskProps = {
    id: Date.now(),
    task,
    detail,
  };

  const updatedTasks = [...tasks, newTask];

  await AsyncStorage.setItem(
    TASKS_KEY,
    JSON.stringify(updatedTasks)
  );
  router.replace('/home');
  return updatedTasks;
};

export const addDone = async (id:number) => {
  const done = await getDone();

  const updatedDone = [...done, id];

  await AsyncStorage.setItem(
    DONE_KEY,
    JSON.stringify(updatedDone)
  );
  return updatedDone;
};

export const deleteTask = async (id: number) => {
  const tasks = await getTasks();

  const updatedTasks = tasks.filter(
    task => task.id !== id
  );

  await AsyncStorage.setItem(
    TASKS_KEY,
    JSON.stringify(updatedTasks)
  );
  return updatedTasks;
};

export const deleteDone = async (id: number) => {
  const dones = await getDone();

  const updatedDone = dones.filter(
    done => done !== id
  );

  await AsyncStorage.setItem(
    DONE_KEY,
    JSON.stringify(updatedDone)
  );
  return updatedDone;
};

export const updateTask = async (
  id: number,
  task: string,
  detail: string
) => {
  const tasks = await getTasks();

  const updatedTasks = tasks.map(item =>
    item.id === id
      ? { ...item, task, detail }
      : item
  );

  await AsyncStorage.setItem(
    TASKS_KEY,
    JSON.stringify(updatedTasks)
  );

  return updatedTasks;
};

export const refresh = async () => {
  const lastRun = await AsyncStorage.getItem('lastRun');

  const now = Date.now();

  if (!lastRun) {
    await AsyncStorage.setItem('lastRun', now.toString());
    return;
  }

  const diff = now - Number(lastRun);

  if (diff >= 24 * 60 * 60 * 1000) {
    await AsyncStorage.setItem(
    DONE_KEY,
    JSON.stringify([])
  );

    await AsyncStorage.setItem(
      'lastRun',
      now.toString()
    );
  }
};