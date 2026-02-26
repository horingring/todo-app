'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { getToken } from '@/shared/auth/token';
import { todoApi } from '@/entities/todo';

export function useTodoDelete() {
  const queryClient = useQueryClient();

  const { mutate: deleteTodo, isPending: isDeleting } = useMutation({
    mutationFn: (id: string) => todoApi.delete(id, getToken()!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });

  return { deleteTodo, isDeleting };
}
