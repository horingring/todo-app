'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getToken } from '@/shared/auth/token';
import { todoApi, type UpdateTodoInput } from '@/entities/todo';

export function useTodoEdit() {
  const queryClient = useQueryClient();

  const { mutate: updateTodo, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateTodoInput }) =>
      todoApi.update(id, input, getToken()!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  const toggleTodo = (id: string, currentState: boolean) => {
    updateTodo({ id, input: { is_completed: !currentState } });
  };

  return { updateTodo, toggleTodo, isUpdating };
}
