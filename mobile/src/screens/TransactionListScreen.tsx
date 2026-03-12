import React, { useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Text, List, useTheme, ActivityIndicator, FAB, IconButton } from 'react-native-paper';
import { useTransactionStore, Transaction } from '../store/useTransactionStore';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackList = {
  TransactionList: undefined;
  TransactionDetail: { id: number };
  AddEditTransaction: { id?: number };
};

type Props = NativeStackScreenProps<RootStackList, 'TransactionList'>;

export default function TransactionListScreen({ navigation }: Props) {
  const theme = useTheme();
  const { items, loading, fetchTransactions, deleteTransaction } = useTransactionStore();

  const onRefresh = useCallback(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  useEffect(() => {
    onRefresh();
  }, [onRefresh]);

  const renderItem = ({ item }: { item: Transaction }) => (
    <List.Item
      title={`${item.type} – ${(item.amountCents || 0) / 100} ${item.currency}`}
      description={item.description}
      right={(props) => (
        <IconButton
          {...props}
          icon="trash-can-outline"
          onPress={() => deleteTransaction(item.id)}
        />
      )}
      onPress={() => navigation.navigate('TransactionDetail', { id: item.id })}
    />
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {loading && items.length === 0 ? (
        <ActivityIndicator style={styles.loader} />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(t) => String(t.id)}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={onRefresh} />
          }
          ListEmptyComponent={<Text style={styles.empty}>No transactions.</Text>}
        />
      )}
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => navigation.navigate('AddEditTransaction', {})}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: { marginTop: 24 },
  empty: { padding: 24, textAlign: 'center' },
  fab: { position: 'absolute', right: 16, bottom: 16 },
});
