import { create } from 'zustand';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV({ id: 'moneyflow-settings' });
const DARK_KEY = 'darkMode';

function getStored(): boolean {
  return storage.getBoolean(DARK_KEY) ?? false;
}

function setStored(value: boolean) {
  storage.set(DARK_KEY, value);
}

interface ThemeState {
  isDark: boolean;
  setDark: (value: boolean) => void;
  hydrate: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  isDark: getStored(),
  setDark: (value) => {
    setStored(value);
    set({ isDark: value });
  },
  hydrate: () => set({ isDark: getStored() }),
}));
