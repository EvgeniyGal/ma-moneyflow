import { create } from 'zustand';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV({ id: 'moneyflow-auth' });
const TOKEN_KEY = 'jwt';

export function getToken(): string | null {
  return storage.getString(TOKEN_KEY) ?? null;
}

function persistToken(value: string | null) {
  if (value) storage.set(TOKEN_KEY, value);
  else storage.delete(TOKEN_KEY);
}

interface AuthState {
  token: string | null;
  isHydrated: boolean;
  setToken: (t: string | null) => void;
  hydrate: () => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  isHydrated: false,
  setToken: (t) => {
    persistToken(t);
    set({ token: t });
  },
  hydrate: () => set({ token: getToken(), isHydrated: true }),
  signOut: () => {
    persistToken(null);
    set({ token: null });
  },
}));
