import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Switch, Button, Divider } from 'react-native-paper';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';
import { analyticsApi } from '../api/client';

export default function SettingsScreen() {
  const theme = useTheme();
  const signOut = useAuthStore((s) => s.signOut);
  const isDark = useThemeStore((s) => s.isDark);
  const setDark = useThemeStore((s) => s.setDark);
  const [exporting, setExporting] = useState(false);

  const handleExport = async (format: 'csv' | 'pdf') => {
    setExporting(true);
    try {
      await analyticsApi.exportReport(format);
      // TODO: save file or show success (e.g. react-native-blob-util / share)
    } finally {
      setExporting(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <List.Section>
        <List.Subheader>Appearance</List.Subheader>
        <List.Item
          title="Dark mode"
          right={() => <Switch value={isDark} onValueChange={setDark} />}
        />
      </List.Section>
      <Divider />
      <List.Section>
        <List.Subheader>Data & export</List.Subheader>
        <List.Item
          title="Export report (PDF / CSV)"
          description="Download financial report for selected period"
          onPress={() => handleExport('csv')}
          disabled={exporting}
          right={(props) => <List.Icon {...props} icon="file-download-outline" />}
        />
      </List.Section>
      <Divider />
      <List.Section>
        <List.Subheader>Budget & notifications</List.Subheader>
        <List.Item
          title="Budget planning"
          description="Set and track budgets by category"
          onPress={() => {}}
          right={(props) => <List.Icon {...props} icon="chart-box-outline" />}
        />
        <List.Item
          title="Unusual spending alerts"
          description="Get notified when spending is above usual"
          right={(props) => <List.Icon {...props} icon="bell-outline" />}
        />
      </List.Section>
      <View style={styles.footer}>
        <Button mode="contained-tonal" onPress={signOut}>
          Sign out
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  footer: { padding: 16, paddingTop: 32 },
});
