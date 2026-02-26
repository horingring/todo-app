'use client';

import { ThemeToggle } from '@/features/toggle-theme';
import { useAuth } from '@/features/auth';
import { Button } from '@/shared/ui/Button';

export function Header() {
  const { logout } = useAuth();

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">
        Todo App
      </h1>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button variant="ghost" size="sm" onClick={logout}>
          로그아웃
        </Button>
      </div>
    </header>
  );
}
