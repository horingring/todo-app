import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4">
      <div className="text-center max-w-md">
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          Todo App
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          할 일을 쉽고 간편하게 관리하세요.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/auth/login"
            className="px-6 py-2.5 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium text-sm transition-colors"
          >
            로그인
          </Link>
          <Link
            href="/auth/signup"
            className="px-6 py-2.5 rounded-md border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-medium text-sm transition-colors"
          >
            회원가입
          </Link>
        </div>
      </div>
    </main>
  );
}
