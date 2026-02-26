'use client';

import { useTodoList, TodoItem } from '@/entities/todo';
import { TodoAddForm } from '@/features/todo-create';
import { useTodoEdit } from '@/features/todo-edit';
import { useTodoDelete } from '@/features/todo-delete';

export function TodoListWidget() {
  const { data: todos = [], isLoading, isError } = useTodoList();
  const { toggleTodo, updateTodo } = useTodoEdit();
  const { deleteTodo } = useTodoDelete();

  if (isLoading) {
    return (
      <div className="space-y-3">
        <TodoAddForm />
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-12 rounded-lg bg-gray-100 dark:bg-gray-800 animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-3">
        <TodoAddForm />
        <p className="text-center text-sm text-red-500 py-4">
          목록을 불러오지 못했습니다.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <TodoAddForm />
      {todos.length === 0 ? (
        <p className="text-center text-sm text-gray-400 dark:text-gray-500 py-8">
          할 일이 없습니다. 새 항목을 추가해보세요!
        </p>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={(id, input) => updateTodo({ id, input })}
            />
          ))}
        </ul>
      )}
      {todos.length > 0 && (
        <p className="text-xs text-gray-400 dark:text-gray-500 text-right">
          완료: {todos.filter((t) => t.is_completed).length} / {todos.length}
        </p>
      )}
    </div>
  );
}
