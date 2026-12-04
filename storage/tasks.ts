import { open, type DB } from '@op-engineering/op-sqlite';

export interface TaskDraft {
  title: string;
  content: string;
}

export interface TaskItem extends TaskDraft {
  id: number;
  date: Date;
  completed: boolean;
}

let database: DB | undefined;

function getDatabase(): DB {
  if (!database) {
    const connection = open({ name: 'todo.sqlite' });
    try {
      connection.executeSync(`CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0, 1))
      )`);
      database = connection;
    } catch (error) {
      connection.close();
      throw error;
    }
  }
  return database;
}

export function loadTasks(): TaskItem[] {
  const { rows } = getDatabase().executeSync(
    'SELECT id, title, content, created_at, completed FROM tasks ORDER BY id DESC',
  );
  return rows.map(row => ({
    id: Number(row.id),
    title: String(row.title),
    content: String(row.content),
    date: new Date(Number(row.created_at)),
    completed: row.completed === 1,
  }));
}

export function addTask(draft: TaskDraft): TaskItem {
  const date = new Date();
  const { insertId } = getDatabase().executeSync(
    'INSERT INTO tasks (title, content, created_at) VALUES (?, ?, ?)',
    [draft.title, draft.content, date.getTime()],
  );
  if (insertId == null) {
    throw new Error('SQLite no devolvió el identificador de la tarea.');
  }
  return { ...draft, id: insertId, date, completed: false };
}

export function toggleTask(id: number) {
  getDatabase().executeSync(
    'UPDATE tasks SET completed = 1 - completed WHERE id = ?',
    [id],
  );
}

export function deleteTask(id: number) {
  getDatabase().executeSync('DELETE FROM tasks WHERE id = ?', [id]);
}
