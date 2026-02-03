// src/services/api.ts
const API_BASE_URL = 'http://localhost:3001/api';

export interface Todo {
  id: number;
  title: string;
  status: 'created' | 'on_going' | 'completed' | 'problem';
  problem_desc?: string;
  ai_recommendation?: string;
  created_at?: string;
}

export interface TodoData {
  title: string;
  problem_desc?: string;
}

export interface RecommendationResponse {
  recommendation: string;
}

export const todoApi = {
  // Get all todos
  getAllTodos: async (): Promise<Todo[]> => {
    const response = await fetch(`${API_BASE_URL}/todos`);
    if (!response.ok) throw new Error('Gagal mengambil data todos');
    return response.json();
  },

  // Create new todo
  createTodo: async (todoData: TodoData): Promise<Todo> => {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todoData)
    });
    if (!response.ok) throw new Error('Gagal menambahkan todo');
    return response.json();
  },

  // Update todo status
  updateStatus: async (id: number, status: Todo['status']): Promise<Todo> => {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!response.ok) throw new Error('Gagal mengubah status');
    return response.json();
  },

  // Get AI recommendation
  getRecommendation: async (id: number): Promise<RecommendationResponse> => {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`);
    if (!response.ok) throw new Error('Gagal mengambil rekomendasi');
    return response.json();
  }
};