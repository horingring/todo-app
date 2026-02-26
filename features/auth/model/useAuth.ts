'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from '../api/auth.api';
import { setToken, getToken, removeToken } from '@/shared/auth/token';

export function useAuth() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await authApi.login(email, password);
      setToken(res.access_token);
      router.push('/todos');
    } catch (e) {
      setError(e instanceof Error ? e.message : '로그인에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await authApi.signup(email, password);
      setToken(res.access_token);
      router.push('/todos');
    } catch (e) {
      setError(e instanceof Error ? e.message : '회원가입에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    const token = getToken();
    if (token) {
      try {
        await authApi.logout(token);
      } catch {
        // 로그아웃 API 실패해도 로컬 토큰은 삭제
      }
    }
    removeToken();
    router.push('/auth/login');
  };

  return {
    isAuthenticated: !!getToken(),
    isLoading,
    error,
    login,
    signup,
    logout,
  };
}
