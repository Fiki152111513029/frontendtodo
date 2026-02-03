import React, { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';

interface TodoFormData {
  title: string;
  problem_desc?: string;
}

interface TodoFormProps {
  onSubmit: (todoData: TodoFormData) => Promise<void>;
  loading: boolean;
}

const TodoForm: React.FC<TodoFormProps> = ({ onSubmit, loading }) => {
  const [title, setTitle] = useState('');
  const [problemDesc, setProblemDesc] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await onSubmit({
      title,
      problem_desc: problemDesc || undefined
    });

    setTitle('');
    setProblemDesc('');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Tambah Todo Baru</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Judul Todo *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Masukkan judul todo..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-medium"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Menambahkan...
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Tambah Todo
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default TodoForm;