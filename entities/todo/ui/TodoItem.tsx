'use client';

import { useState } from 'react';
import type { Todo, UpdateTodoInput } from '../model/todo.types';
import { Button } from '@/shared/ui/Button';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, currentState: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, input: UpdateTodoInput) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleSave = () => {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    onEdit(todo.id, { title: trimmed });
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <li className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <input
        type="checkbox"
        checked={todo.is_completed}
        onChange={() => onToggle(todo.id, todo.is_completed)}
        className="w-4 h-4 cursor-pointer accent-blue-600"
      />

      {isEditing ? (
        <input
          autoFocus
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent border-b border-blue-500 outline-none text-gray-900 dark:text-gray-100"
        />
      ) : (
        <span
          className={`flex-1 text-sm text-gray-900 dark:text-gray-100 ${
            todo.is_completed ? 'line-through text-gray-400 dark:text-gray-500' : ''
          }`}
        >
          {todo.title}
        </span>
      )}

      <div className="flex gap-1 shrink-0">
        {!isEditing && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
            aria-label="수정"
          >
            수정
          </Button>
        )}
        <Button
          variant="danger"
          size="sm"
          onClick={() => onDelete(todo.id)}
          aria-label="삭제"
        >
          삭제
        </Button>
      </div>
    </li>
  );
}
