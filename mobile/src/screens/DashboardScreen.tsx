import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator } from 'react-native-paper';
import { useTransactionStore } from '../store/useTransactionStore';
import { analyticsApi } from '../api/client';
import { useState } from 'react';

export default function DashboardScreen() {
  const theme = useTheme();
  const { items, loading, fetchTransactions } = useTransactionStore();
  const [analytics, setAnalytics] = useState<{ daily?: unknown; weekly?: unknown; monthly?: unknown }>({});

  useEffect(() => {
    fetchTransactions();
    Promise.all([
      analyticsApi.daily().then((r) => r.data),
      analyticsApi.weekly().then((r) => r.data),
      analyticsApi.monthly().then((r) => r.data),
    ])
      .then(([daily, weekly, monthly]) => setAnalytics({ daily, weekly, monthly }))
      .catch(() => {});
  }, [fetchTransactions]);

  const recent = items.slice(0, 5);
  const totalIncome = items.filter((t) => t.type === 'income').reduce((s, t) => s + (t.amountCents || 0), 0);
  const totalExpense = items.filter((t) => t.type === 'expense').reduce((s, t) => s + (t.amountCents || 0), 0);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]} contentContainerStyle={styles.content}>
      <Text variant="headlineMedium" style={styles.title}>Dashboard</Text>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="labelMedium">Summary</Text>
          <Text>Income: {totalIncome / 100} | Expense: {totalExpense / 100}</Text>
        </Card.Content>
      </Card>

      {loading ? (
        <ActivityIndicator style={styles.loader} />
      ) : (
        <>
          <Text variant="titleMedium" style={styles.section}>Recent transactions</Text>
          {recent.length === 0 ? (
            <Text variant="bodyMedium">No transactions yet.</Text>
          ) : (
            recent.map((t) => (
              <Card key={t.id} style={styles.card}>
                <Card.Content>
                  <Text>{t.type} – {(t.amountCents || 0) / 100} {t.currency}</Text>
                  {t.description && <Text variant="bodySmall">{t.description}</Text>}
                </Card.Content>
              </Card>
            ))
          )}
        </>
      )}

      {Object.keys(analytics).length > 0 && (
        <Text variant="titleMedium" style={styles.section}>Analytics loaded</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  title: { marginBottom: 16 },
  card: { marginBottom: 12 },
  section: { marginTop: 16, marginBottom: 8 },
  loader: { marginVertical: 24 },
});
