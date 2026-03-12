import { create } from 'zustand';
import { transactionsApi } from '../api/client';

export interface Transaction {
  id: number;
  type: 'income' | 'expense';
  amountCents: number;
  currency: string;
  description?: string;
  createdAt?: string;
  [key: string]: unknown;
}

interface TransactionState {
  items: Transaction[];
  loading: boolean;
  error: string | null;
  fetchTransactions: () => Promise<void>;
  deleteTransaction: (id: number) => Promise<void>;
  setItems: (items: Transaction[]) => void;
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  items: [],
  loading: false,
  error: null,
  fetchTransactions: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await transactionsApi.list();
      set({ items: (data.items || []) as Transaction[] });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Failed to load' });
    } finally {
      set({ loading: false });
    }
  },
  deleteTransaction: async (id) => {
    try {
      await transactionsApi.delete(id);
      set({ items: get().items.filter((t) => t.id !== id) });
    } catch (e) {
      set({ error: e instanceof Error ? e.message : 'Delete failed' });
    }
  },
  setItems: (items) => set({ items }),
}));
