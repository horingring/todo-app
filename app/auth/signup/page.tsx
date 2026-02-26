import { SignupForm } from '@/features/auth';

export default function SignupPage() {
  return (
    <main className="flex items-center justify-center min-h-screen px-4">
      <div className="w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-gray-100">
          회원가입
        </h2>
        <SignupForm />
      </div>
    </main>
  );
}
