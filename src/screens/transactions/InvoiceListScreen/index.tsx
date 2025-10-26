import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, RefreshControl } from 'react-native';
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../../hooks/useLanguage';
import { useRTL } from '../../../hooks/useRTL';
import { getAllInvoices } from '../../../database/operations';
import { formatCurrency } from '../../../utils/calculations';
import { COLORS } from '../../../utils/colors';
import CustomHeader from '../../../components/CustomHeader';
import type { Invoice } from '../../../types';
import { styles } from './styles';
import type { InvoiceListScreenProps } from './types';

const InvoiceListScreen: React.FC<InvoiceListScreenProps> = ({ navigation }) => {
  const { t } = useLanguage();
  const isRTL = useRTL();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadInvoices();
    const unsubscribe = navigation.addListener('focus', loadInvoices);
    return unsubscribe;
  }, [navigation]);

  const loadInvoices = async () => {
    try {
      const data = await getAllInvoices();
      setInvoices(data);
    } catch (error) {
      Toast.show({ type: 'error', text1: t('errors.error'), text2: t('transactions.failedToLoadInvoices') });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadInvoices();
    setRefreshing(false);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const calculateTotalSales = (): number => {
    return invoices.reduce((sum, invoice) => sum + invoice.total_due, 0);
  };

  const renderItem = ({ item }: { item: Invoice }) => (
    <View style={styles.invoiceCard}>
      <View style={[styles.invoiceHeader, isRTL && { flexDirection: 'row-reverse' }]}>
        <View>
          <Text style={[styles.invoiceNumber, isRTL ? styles.rightAligned : styles.leftAligned]}>{item.invoice_number}</Text>
          <Text style={[styles.invoiceDate, isRTL ? styles.rightAligned : styles.leftAligned]}>{formatDate(item.invoice_date)}</Text>
        </View>
        <View style={styles.invoiceTotal}>
          <Text style={[styles.totalLabel, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.totalDue')}</Text>
          <Text style={[styles.totalAmount, isRTL ? styles.rightAligned : styles.leftAligned]}>${formatCurrency(item.total_due)}</Text>
        </View>
      </View>
      <View style={styles.invoiceBody}>
        <View style={styles.customerInfo}>
          <Text style={[styles.customerLabel, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.customer')}</Text>
          <Text style={[styles.customerName, isRTL ? styles.rightAligned : styles.leftAligned]}>{item.customer_name}</Text>
        </View>
        <View style={styles.amountBreakdown}>
          <View style={[styles.breakdownRow, isRTL && { flexDirection: 'row-reverse' }]}>
            <Text style={[styles.breakdownLabel, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.subtotal')}:</Text>
            <Text style={[styles.breakdownValue, isRTL ? styles.rightAligned : styles.leftAligned]}>${formatCurrency(item.subtotal)}</Text>
          </View>
          <View style={[styles.breakdownRow, isRTL && { flexDirection: 'row-reverse' }]}>
            <Text style={[styles.breakdownLabel, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.vat')} (15%):</Text>
            <Text style={[styles.breakdownValue, isRTL ? styles.rightAligned : styles.leftAligned]}>${formatCurrency(item.vat_amount)}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <CustomHeader title={t('transactions.invoiceList')} />
      <View style={styles.summaryCard}>
        <Text style={[styles.summaryLabel, styles.centerAligned]}>{t('transactions.totalSales')}</Text>
        <Text style={[styles.summaryValue, styles.centerAligned]}>${formatCurrency(calculateTotalSales())}</Text>
        <Text style={[styles.summaryCount, styles.centerAligned]}>{invoices.length} {t('transactions.invoices')}</Text>
      </View>

      <FlatList
        data={invoices}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.PRIMARY]} tintColor={COLORS.PRIMARY} />}
        ListEmptyComponent={<Text style={[styles.emptyText, styles.centerAligned]}>{t('transactions.noInvoices')}</Text>}
      />
    </View>
  );
};

export default InvoiceListScreen;
