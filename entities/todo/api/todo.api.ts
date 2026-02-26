import { bkendFetch } from '@/shared/api/bkend';
import type { Todo, CreateTodoInput, UpdateTodoInput } from '../model/todo.types';

export const todoApi = {
  list: (token: string): Promise<Todo[]> =>
    bkendFetch<Todo[]>(
      '/rest/v1/todos?order=created_at.desc',
      {},
      token
    ),

  create: (input: CreateTodoInput, token: string): Promise<Todo> =>
    bkendFetch<Todo>(
      '/rest/v1/todos',
      {
        method: 'POST',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify(input),
      },
      token
    ),

  update: (id: string, input: UpdateTodoInput, token: string): Promise<Todo> =>
    bkendFetch<Todo>(
      `/rest/v1/todos?id=eq.${id}`,
      {
        method: 'PATCH',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify(input),
      },
      token
    ),

  delete: (id: string, token: string): Promise<void> =>
    bkendFetch<void>(
      `/rest/v1/todos?id=eq.${id}`,
      { method: 'DELETE' },
      token
    ),
};
