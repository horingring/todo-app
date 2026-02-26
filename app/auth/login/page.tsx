import { LoginForm } from '@/features/auth';

export default function LoginPage() {
  return (
    <main className="flex items-center justify-center min-h-screen px-4">
      <div className="w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-gray-100">
          로그인
        </h2>
        <LoginForm />
      </div>
    </main>
  );
}
