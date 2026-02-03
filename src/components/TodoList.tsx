import React from 'react';
import { Loader2 } from 'lucide-react';
import TodoItem from './TodoItem';


interface Todo {
  id: number;
  title: string;
  status: 'created' | 'on_going' | 'completed' | 'problem';
  problem_desc?: string;
  ai_recommendation?: string;
  created_at?: string;
}

interface TodoListProps {
  todos: Todo[];
  loading: boolean;
  searchQuery: string;
  onStatusChange: (id: number, status: string) => void;
  onShowDetail: (todo: Todo) => void;
}

const TodoList: React.FC<TodoListProps> = ({ 
  todos, 
  loading, 
  searchQuery, 
  onStatusChange, 
  onShowDetail 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">
          Daftar Todo ({todos.length})
        </h2>
      </div>
      
      {loading && !todos.length ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <span className="ml-3 text-gray-600">Memuat data...</span>
        </div>
      ) : todos.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          {searchQuery ? 'Tidak ada todo yang cocok dengan pencarian' : 'Belum ada todo. Tambahkan todo pertama Anda!'}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                  #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Judul
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-48">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {todos.map((todo, index) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  index={index}
                  onStatusChange={onStatusChange}
                  onShowDetail={onShowDetail}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TodoList;