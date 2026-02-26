const TOKEN_KEY = 'todo_access_token';
const MAX_AGE = 60 * 60 * 24 * 7; // 7일

export const setToken = (token: string): void => {
  if (typeof document !== 'undefined') {
    document.cookie = `${TOKEN_KEY}=${token}; path=/; SameSite=Strict; max-age=${MAX_AGE}`;
  }
};

export const getToken = (): string | null => {
  if (typeof document !== 'undefined') {
    const match = document.cookie.match(new RegExp(`(?:^|; )${TOKEN_KEY}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : null;
  }
  return null;
};

export const removeToken = (): void => {
  if (typeof document !== 'undefined') {
    document.cookie = `${TOKEN_KEY}=; path=/; max-age=0`;
  }
};
