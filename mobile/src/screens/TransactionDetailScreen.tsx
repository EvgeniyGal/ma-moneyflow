import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, Button } from 'react-native-paper';
import { useTransactionStore } from '../store/useTransactionStore';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackList = { TransactionDetail: { id: number }; AddEditTransaction: { id?: number } };

type Props = NativeStackScreenProps<RootStackList, 'TransactionDetail'>;

export default function TransactionDetailScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const { id } = route.params;
  const { items, deleteTransaction } = useTransactionStore();
  const item = items.find((t) => t.id === id);

  if (!item) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text>Transaction not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]} contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="labelMedium">Type</Text>
          <Text variant="bodyLarge">{item.type}</Text>
          <Text variant="labelMedium" style={styles.field}>Amount</Text>
          <Text variant="bodyLarge">{(item.amountCents || 0) / 100} {item.currency}</Text>
          {item.description && (
            <>
              <Text variant="labelMedium" style={styles.field}>Description</Text>
              <Text>{item.description}</Text>
            </>
          )}
        </Card.Content>
      </Card>
      <Text variant="bodySmall" style={styles.hint}>Attachments: list and download when backend /files/:id is implemented.</Text>
      <Button mode="outlined" onPress={() => navigation.navigate('AddEditTransaction', { id: item.id })} style={styles.button}>
        Edit
      </Button>
      <Button mode="contained-tonal" onPress={() => { deleteTransaction(item.id); navigation.goBack(); }} style={styles.button}>
        Delete
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  card: { marginBottom: 16 },
  field: { marginTop: 12 },
  hint: { marginBottom: 16 },
  button: { marginBottom: 8 },
});
