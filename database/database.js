
import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';

let dbPromise = null;


async function getDB() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync('tasks.db');
  }
  return await dbPromise;
}

function getWebTasks() {
  try {
    const data = localStorage.getItem('tasks');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Lỗi đọc dữ liệu:', error);
    return [];
  }
}


function saveWebTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}


export async function initDatabase() {
  if (Platform.OS === 'web') {
    return;
  }

  const db = await getDB();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      completed INTEGER DEFAULT 0,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
}


export async function getTasks() {
  if (Platform.OS === 'web') {
    return getWebTasks().sort((a, b) => b.id - a.id);
  }

  const db = await getDB();

  return await db.getAllAsync(
    'SELECT * FROM tasks ORDER BY id DESC'
  );
}

export async function addTask(title, description) {
  if (!title || !title.trim()) {
    throw new Error('Tên công việc không được để trống');
  }

  if (Platform.OS === 'web') {
    const tasks = getWebTasks();

    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title: title.trim(),
      description: description || '',
      completed: 0,
      createdAt: new Date().toISOString()
    };

    tasks.unshift(newTask);
    saveWebTasks(tasks);
    return;
  }

  const db = await getDB();

  await db.runAsync(
    'INSERT INTO tasks (title, description) VALUES (?, ?)',
    [title.trim(), description || '']
  );
}


export async function updateTask(id, title, description) {
  if (Platform.OS === 'web') {
    const tasks = getWebTasks().map(task =>
      String(task.id) === String(id)
        ? {
            ...task,
            title: title.trim(),
            description: description || ''
          }
        : task
    );

    saveWebTasks(tasks);
    return;
  }

  const db = await getDB();

  await db.runAsync(
    'UPDATE tasks SET title = ?, description = ? WHERE id = ?',
    [title.trim(), description || '', id]
  );
}


export async function deleteTask(id) {
  if (Platform.OS === 'web') {
    const tasks = getWebTasks().filter(
      task => String(task.id) !== String(id)
    );

    saveWebTasks(tasks);
    return;
  }

  const db = await getDB();

  await db.runAsync(
    'DELETE FROM tasks WHERE id = ?',
    [id]
  );
}


export async function toggleTask(id, completed) {
  if (Platform.OS === 'web') {
    const tasks = getWebTasks().map(task =>
      String(task.id) === String(id)
        ? { ...task, completed: completed ? 1 : 0 }
        : task
    );

    saveWebTasks(tasks);
    return;
  }

  const db = await getDB();

  await db.runAsync(
    'UPDATE tasks SET completed = ? WHERE id = ?',
    [completed ? 1 : 0, id]
  );
}
