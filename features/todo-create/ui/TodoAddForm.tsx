'use client';

import { useState } from 'react';
import { useTodoCreate } from '../model/useTodoCreate';
import { Button } from '@/shared/ui/Button';

export function TodoAddForm() {
  const [title, setTitle] = useState('');
  const { createTodo, isCreating } = useTodoCreate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    createTodo(trimmed, {
      onSuccess: () => setTitle(''),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="새 할 일 입력..."
        className="flex-1 px-3 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
      />
      <Button type="submit" disabled={isCreating || !title.trim()}>
        {isCreating ? '추가 중...' : '추가'}
      </Button>
    </form>
  );
}
