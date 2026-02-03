import React from 'react';

interface Todo {
  id: number;
  title: string;
  status: 'created' | 'on_going' | 'completed' | 'problem';
  problem_desc?: string;
  ai_recommendation?: string;
  created_at?: string;
}

interface TodoItemProps {
  todo: Todo;
  index: number;
  onStatusChange: (id: number, status: string) => void;
  onShowDetail: (todo: Todo) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, index,  onShowDetail }) => {
  return (
    <tr className="hover:bg-gray-50 transition">
      <td className="px-6 py-4 text-sm text-gray-500">
        {index + 1}
      </td>
      <td className="px-6 py-4">
        <div className="text-sm font-medium text-gray-900">{todo.title}</div>
        {todo.problem_desc && (
          <div className="text-sm text-gray-500 mt-1 line-clamp-1">
            {todo.problem_desc}
          </div>
        )}
      </td>
      <td className="px-6 py-4">
        {todo.status && (
          <div className="text-sm text-gray-500 mt-1 line-clamp-1">
            {todo.status}
          </div>
        )}
      </td>
      <td className="px-6 py-4">
        <button
          onClick={() => onShowDetail(todo)}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium transition"
        >
          Lihat Detail
        </button>
      </td>
    </tr>
  );
};

export default TodoItem;