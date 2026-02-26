import type { Metadata } from 'next';
import { Providers } from '@/shared/providers/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Todo App',
  description: '개인 Todo 관리 앱',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
