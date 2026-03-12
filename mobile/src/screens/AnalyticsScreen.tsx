import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, SegmentedButtons, useTheme, ActivityIndicator } from 'react-native-paper';
import { LineChart } from 'react-native-chart-kit';
import { analyticsApi } from '../api/client';

export default function AnalyticsScreen() {
  const theme = useTheme();
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('monthly');
  const [data, setData] = useState<{ labels?: string[]; datasets?: { data: number[] }[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const api = period === 'daily' ? analyticsApi.daily : period === 'weekly' ? analyticsApi.weekly : analyticsApi.monthly;
    api()
      .then((r) => {
        const d = r.data as { buckets?: { label: string; total: number }[] };
        if (d?.buckets?.length) {
          setData({
            labels: d.buckets.map((b) => b.label),
            datasets: [{ data: d.buckets.map((b) => b.total / 100) }],
          });
        } else {
          setData({ labels: [], datasets: [{ data: [] }] });
        }
      })
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [period]);

  const chartConfig = {
    backgroundColor: theme.colors.surface,
    backgroundGradientFrom: theme.colors.surface,
    backgroundGradientTo: theme.colors.surface,
    decimalPlaces: 0,
    color: () => theme.colors.primary,
    labelColor: () => theme.colors.onSurface,
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]} contentContainerStyle={styles.content}>
      <Text variant="headlineSmall" style={styles.title}>Analytics</Text>
      <SegmentedButtons
        buttons={[
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
        ]}
        value={period}
        onValueChange={(v) => setPeriod(v as 'daily' | 'weekly' | 'monthly')}
        style={styles.segmented}
      />
      {loading ? (
        <ActivityIndicator style={styles.loader} />
      ) : data?.datasets?.[0]?.data?.length ? (
        <LineChart
          data={data}
          width={Dimensions.get('window').width - 48}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      ) : (
        <Text variant="bodyMedium">No analytics data yet. Add transactions to see charts.</Text>
      )}
      <Text variant="bodySmall" style={styles.hint}>Category breakdown: wire when backend returns category aggregates.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  title: { marginBottom: 16 },
  segmented: { marginBottom: 16 },
  loader: { marginVertical: 24 },
  chart: { marginVertical: 16, borderRadius: 8 },
  hint: { marginTop: 16 },
});
