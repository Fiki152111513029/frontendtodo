import { useState, useEffect } from 'react';
import { todoApi } from '../services/api';

interface Todo {
  id: number;
  title: string;
  status: 'created' | 'on_going' | 'completed' | 'problem';
  problem_desc?: string;
  ai_recommendation?: string;
  created_at?: string;
}

interface TodoData {
  title: string;
  problem_desc?: string;
}

interface UseTodosReturn {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  fetchTodos: () => Promise<void>;
  addTodo: (todoData: TodoData) => Promise<void>;
  updateStatus: (id: number, status: Todo['status']) => Promise<void>;
}

export const useTodos = (): UseTodosReturn => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await todoApi.getAllTodos();
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (todoData: TodoData) => {
    setLoading(true);
    setError(null);
    try {
      await todoApi.createTodo(todoData);
      await fetchTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: number, status: Todo['status']) => {
    setError(null);
    try {
      await todoApi.updateStatus(id, status);
      await fetchTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return {
    todos,
    loading,
    error,
    fetchTodos,
    addTodo,
    updateStatus
  };
};