'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getToken } from '@/shared/auth/token';
import { todoApi } from '@/entities/todo';

export function useTodoCreate() {
  const queryClient = useQueryClient();

  const { mutate: createTodo, isPending: isCreating } = useMutation({
    mutationFn: (title: string) => todoApi.create({ title }, getToken()!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  return { createTodo, isCreating };
}
