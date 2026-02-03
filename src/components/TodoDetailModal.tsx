import React, { useState, useEffect } from 'react';
import { X, Loader2, CheckCircle, Clock } from 'lucide-react';
import { todoApi } from '../services/api';

interface Todo {
  id: number;
  title: string;
  status: 'created' | 'on_going' | 'completed' | 'problem';
  problem_desc?: string;
  ai_recommendation?: string;
  created_at?: string;
}

interface TodoDetailModalProps {
  todo: Todo | null;
  onClose: () => void;
}

const TodoDetailModal: React.FC<TodoDetailModalProps> = ({ todo, onClose }) => {
  const [loadingRecommendation, setLoadingRecommendation] = useState(false);
  const [recommendation, setRecommendation] = useState<string | null>(todo?.ai_recommendation || null);

  useEffect(() => {
    if (todo && !recommendation) {
      fetchRecommendation();
    }
  }, [todo]);

  const fetchRecommendation = async () => {
    if (!todo) return;
    
    setLoadingRecommendation(true);
    try {
      const data = await todoApi.getRecommendation(todo.id);
      setRecommendation(data.recommendation);
    } catch (err) {
      console.error('Gagal mengambil rekomendasi:', err);
    } finally {
      setLoadingRecommendation(false);
    }
  };

  const getStatusBadge = (status: Todo['status']) => {
    const statusConfig = {
      created: { color: 'bg-yellow-100 text-yellow-800', icon: Clock, label: 'created' },
      on_going: { color: 'bg-blue-100 text-blue-800', icon: Loader2, label: 'on_going' },
      completed: { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'completed' },
      problem: { color: 'bg-red-100 text-red-800', icon: CheckCircle, label: 'problem' }
    };
    
    const config = statusConfig[status] || statusConfig.on_going;
    const Icon = config.icon;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {config.label}
      </span>
    );
  };

  if (!todo) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-800">Detail Todo</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Judul</label>
            <p className="text-lg font-semibold text-gray-900">{todo.title}</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Status</label>
            {getStatusBadge(todo.status)}
          </div>
          
          {todo.problem_desc && (
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Deskripsi Masalah
              </label>
              <p className="text-gray-700 bg-gray-50 p-4 rounded-lg whitespace-pre-wrap">
                {todo.problem_desc}
              </p>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              Rekomendasi AI
            </label>
            {loadingRecommendation ? (
              <div className="bg-blue-50 p-4 rounded-lg flex items-center gap-3">
                <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                <span className="text-blue-700">Mengambil rekomendasi AI...</span>
              </div>
            ) : recommendation ? (
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                <p className="text-gray-700 whitespace-pre-wrap">
                  {recommendation}
                </p>
              </div>
            ) : (
              <div className="bg-gray-50 p-4 rounded-lg text-gray-500 italic">
                Rekomendasi AI belum tersedia untuk todo ini
              </div>
            )}
          </div>
          
          {todo.created_at && (
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Dibuat Pada
              </label>
              <p className="text-gray-700">
                {new Date(todo.created_at).toLocaleString('id-ID')}
              </p>
            </div>
          )}
        </div>
        
        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition font-medium"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoDetailModal;