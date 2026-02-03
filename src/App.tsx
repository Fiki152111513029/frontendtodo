// Hapus import React jika tidak digunakan
// import React, { useState, useEffect } from 'react';
import { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import TodoForm from './components/TodoForm';
import SearchBar from './components/SearchBar';
import TodoList from './components/TodoList';
import TodoDetailModal from './components/TodoDetailModal';
import { useTodos } from './hooks/useTodos';
import './App.css';

interface Todo {
  id: number;
  title: string;
  status: 'created' | 'on_going' | 'completed' | 'problem';
  problem_desc?: string;
  ai_recommendation?: string;
  created_at?: string;
}

function App() {
  const { todos, loading, error, addTodo, updateStatus } = useTodos();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredTodos, setFilteredTodos] = useState<Todo[]>([]);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredTodos(todos);
    } else {
      const filtered = todos.filter(todo =>
        todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (todo.problem_desc && todo.problem_desc.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredTodos(filtered);
    }
  }, [searchQuery, todos]);

  const handleShowDetail = (todo: Todo) => {
    setSelectedTodo(todo);
    setShowDetail(true);
  };

  const handleCloseDetail = () => {
    setShowDetail(false);
    setSelectedTodo(null);
  };

  const handleStatusChange = (id: number, status: string) => {
    updateStatus(id, status as Todo['status']);
  };

  const handleAddTodo = async (todoData: { title: string; problem_desc?: string }) => {
    await addTodo(todoData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-5xl mx-auto">
       
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Todo List Manager</h1>
          <p className="text-gray-600">Kelola tugas Anda dengan mudah</p>
        </div>

       
        <TodoForm onSubmit={handleAddTodo} loading={loading} />

        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-medium text-red-800">Terjadi Kesalahan</h3>
              <p className="text-sm text-red-600 mt-1">{error}</p>
            </div>
          </div>
        )}

        <TodoList
          todos={filteredTodos}
          loading={loading}
          searchQuery={searchQuery}
          onStatusChange={handleStatusChange}
          onShowDetail={handleShowDetail}
        />

        {showDetail && (
          <TodoDetailModal
            todo={selectedTodo}
            onClose={handleCloseDetail}
          />
        )}
      </div>
    </div>
  );
}

export default App;