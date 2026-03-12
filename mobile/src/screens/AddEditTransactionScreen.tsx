import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Text, useTheme } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { transactionsApi } from '../api/client';
import { useTransactionStore } from '../store/useTransactionStore';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackList = { AddEditTransaction: { id?: number }; TransactionList: undefined };

type Props = NativeStackScreenProps<RootStackList, 'AddEditTransaction'>;

type FormData = {
  type: 'income' | 'expense';
  amountCents: string;
  currency: string;
  description: string;
};

export default function AddEditTransactionScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const id = route.params?.id;
  const { items, fetchTransactions } = useTransactionStore();
  const existing = id ? items.find((t) => t.id === id) : null;

  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      type: existing?.type ?? 'expense',
      amountCents: existing ? String(existing.amountCents) : '',
      currency: existing?.currency ?? 'USD',
      description: existing?.description ?? '',
    },
  });

  const onSubmit = async (data: FormData) => {
    const payload = {
      type: data.type,
      amountCents: Math.round(parseFloat(data.amountCents) * 100) || 0,
      currency: data.currency,
      description: data.description || undefined,
    };
    try {
      if (id) await transactionsApi.update(id, payload);
      else await transactionsApi.create(payload);
      await fetchTransactions();
      navigation.navigate('TransactionList');
    } catch (e) {
      // show error
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]} contentContainerStyle={styles.content}>
      <Controller
        control={control}
        name="type"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <View style={styles.row}>
            <Button mode={value === 'income' ? 'contained' : 'outlined'} onPress={() => onChange('income')}>Income</Button>
            <Button mode={value === 'expense' ? 'contained' : 'outlined'} onPress={() => onChange('expense')}>Expense</Button>
          </View>
        )}
      />
      <Controller
        control={control}
        name="amountCents"
        rules={{ required: 'Amount required' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            label="Amount"
            value={value}
            onChangeText={onChange}
            keyboardType="decimal-pad"
            error={!!errors.amountCents}
            style={styles.input}
          />
        )}
      />
      {errors.amountCents && <Text variant="bodySmall" style={styles.error}>{errors.amountCents.message}</Text>}
      <Controller
        control={control}
        name="currency"
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput label="Currency" value={value} onChangeText={onChange} style={styles.input} />
        )}
      />
      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, value } }) => (
          <TextInput label="Description" value={value} onChangeText={onChange} style={styles.input} multiline />
        )}
      />
      <Text variant="bodySmall" style={styles.hint}>Category and tags: add selectors when backend supports categories/tags.</Text>
      <Button mode="contained" onPress={handleSubmit(onSubmit)} style={styles.button}>
        {id ? 'Update' : 'Create'}
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  row: { flexDirection: 'row', marginBottom: 16, gap: 8 },
  input: { marginBottom: 12 },
  error: { color: 'red', marginBottom: 8 },
  hint: { marginBottom: 16 },
  button: { marginTop: 8 },
});
