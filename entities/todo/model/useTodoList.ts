'use client';

import { useQuery } from '@tanstack/react-query';
import { getToken } from '@/shared/auth/token';
import { todoApi } from '../api/todo.api';

export function useTodoList() {
  const token = getToken();

  return useQuery({
    queryKey: ['todos'],
    queryFn: () => todoApi.list(token!),
    enabled: !!token,
  });
}
