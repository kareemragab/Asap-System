import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Modal } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../../hooks/useLanguage';
import { useRTL } from '../../../hooks/useRTL';
import { getAllCustomers, getAllCategories, getItemsByCategory, createInvoice, generateInvoiceNumber } from '../../../database/operations';
import { calculateExtendedAmount, calculateSubtotal, calculateVAT, calculateTotalDue, formatCurrency, formatDate } from '../../../utils/calculations';
import { validatePositiveInteger } from '../../../utils/validation';
import { COLORS } from '../../../utils/colors';
import CustomHeader from '../../../components/CustomHeader';
import type { Customer, Category, Item, InvoiceLineItem } from '../../../types';
import { styles } from './styles';
import type { CreateInvoiceScreenProps } from './types';

const CreateInvoiceScreen: React.FC<CreateInvoiceScreenProps> = ({ navigation }) => {
  const { t } = useLanguage();
  const isRTL = useRTL();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [invoiceNumber, setInvoiceNumber] = useState('');

  const [customerId, setCustomerId] = useState<number>(0);
  const [invoiceDate, setInvoiceDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [categoryId, setCategoryId] = useState<number>(0);
  const [itemId, setItemId] = useState<number>(0);
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  const [lineItems, setLineItems] = useState<InvoiceLineItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (categoryId > 0) {
      loadItemsByCategory(categoryId);
    }
  }, [categoryId]);

  useEffect(() => {
    const selectedItem = items.find((item) => item.id === itemId);
    if (selectedItem) {
      setPrice(selectedItem.price.toString());
    }
  }, [itemId, items]);

  const loadInitialData = async () => {
    try {
      const [customersData, categoriesData, invNumber] = await Promise.all([
        getAllCustomers(),
        getAllCategories(),
        generateInvoiceNumber(),
      ]);

      setCustomers(customersData);
      setCategories(categoriesData);
      setInvoiceNumber(invNumber);

      if (customersData.length > 0) setCustomerId(customersData[0].id);
      if (categoriesData.length > 0) setCategoryId(categoriesData[0].id);
    } catch (error) {
      Toast.show({ type: 'error', text1: t('errors.error'), text2: t('transactions.failedToLoadData') });
    }
  };

  const loadItemsByCategory = async (catId: number) => {
    try {
      const itemsData = await getItemsByCategory(catId);
      setItems(itemsData);
      if (itemsData.length > 0) {
        setItemId(itemsData[0].id);
        setPrice(itemsData[0].price.toString());
      } else {
        setItemId(0);
        setPrice('');
      }
    } catch (error) {
      Toast.show({ type: 'error', text1: t('errors.error'), text2: t('items.failedToLoadItems') });
    }
  };

  const handleAddLineItem = () => {
    if (!validatePositiveInteger(quantity)) {
      Toast.show({ type: 'error', text1: t('validation.validationError'), text2: t('validation.quantityRequired') });
      return;
    }

    if (!itemId) {
      Toast.show({ type: 'error', text1: t('validation.validationError'), text2: t('validation.itemRequired') });
      return;
    }

    const selectedItem = items.find((item) => item.id === itemId);
    if (!selectedItem) return;

    const qty = parseInt(quantity, 10);
    const itemPrice = parseFloat(price);
    const extended = calculateExtendedAmount(qty, itemPrice);

    const newLineItem: InvoiceLineItem = {
      item_id: itemId,
      item_name: selectedItem.name,
      quantity: qty,
      price: itemPrice,
      extended_amount: extended,
    };

    setLineItems([...lineItems, newLineItem]);
    setQuantity('');
  };

  const handleRemoveLineItem = (index: number) => {
    const newLineItems = lineItems.filter((_, i) => i !== index);
    setLineItems(newLineItems);
  };

  const subtotal = calculateSubtotal(lineItems);
  const vatAmount = calculateVAT(subtotal);
  const totalDue = calculateTotalDue(subtotal);

  const handleSubmit = async () => {
    if (customerId === 0) {
      Toast.show({ type: 'error', text1: t('validation.validationError'), text2: t('validation.customerRequired') });
      return;
    }

    if (lineItems.length === 0) {
      Toast.show({ type: 'error', text1: t('validation.validationError'), text2: t('transactions.atLeastOneItem') });
      return;
    }

    setLoading(true);
    try {
      await createInvoice(customerId, formatDate(invoiceDate), subtotal, vatAmount, totalDue, lineItems);
      Toast.show({ type: 'success', text1: t('errors.success'), text2: t('transactions.invoiceCreated') });
      navigation.goBack();
    } catch (error) {
      Toast.show({ type: 'error', text1: t('errors.error'), text2: t('transactions.failedToCreateInvoice') });
    } finally {
      setLoading(false);
    }
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) setInvoiceDate(selectedDate);
  };

  const handleDateConfirm = () => {
    setShowDatePicker(false);
  };

  return (
    <View style={styles.container}>
      <CustomHeader title={t('transactions.createInvoice')} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.invoiceDetails')}</Text>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.invoiceNumber')}</Text>
          <View style={styles.readOnlyInput}>
            <Text style={[styles.readOnlyText, isRTL ? styles.rightAligned : styles.leftAligned]}>{invoiceNumber}</Text>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.customer')} *</Text>
          <View style={styles.pickerContainer}>
            <Picker selectedValue={customerId} onValueChange={(value) => setCustomerId(value)}>
              {customers.length === 0 && <Picker.Item label={t('transactions.noCustomersAvailable')} value={0} />}
              {customers.map((customer) => (
                <Picker.Item key={customer.id} label={customer.name} value={customer.id} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.invoiceDate')} *</Text>
          <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
            <Text style={[styles.dateButtonText, isRTL ? styles.rightAligned : styles.leftAligned]}>
              {invoiceDate.toLocaleDateString(isRTL ? 'ar-SA' : 'en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.addItems')}</Text>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('items.category')}</Text>
          <View style={styles.pickerContainer}>
            <Picker selectedValue={categoryId} onValueChange={(value) => setCategoryId(value)}>
              {categories.map((category) => (
                <Picker.Item key={category.id} label={category.name} value={category.id} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('items.item')}</Text>
          <View style={styles.pickerContainer}>
            <Picker selectedValue={itemId} onValueChange={(value) => setItemId(value)}>
              {items.length === 0 && <Picker.Item label={t('transactions.noItemsInCategory')} value={0} />}
              {items.map((item) => (
                <Picker.Item key={item.id} label={`${item.name} (${t('items.stock')}: ${item.quantity})`} value={item.id} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={[styles.row, isRTL && { flexDirection: 'row-reverse' }]}>
          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={[styles.label, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('items.quantity')}</Text>
            <TextInput style={styles.input} placeholder="0" value={quantity} onChangeText={setQuantity} keyboardType="number-pad" textAlign={isRTL ? 'right' : 'left'} />
          </View>

          <View style={[styles.inputGroup, styles.halfWidth]}>
            <Text style={[styles.label, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('items.price')}</Text>
            <TextInput style={styles.input} placeholder="0.00" value={price} onChangeText={setPrice} keyboardType="decimal-pad" textAlign={isRTL ? 'right' : 'left'} />
          </View>
        </View>

        <TouchableOpacity style={styles.addItemButton} onPress={handleAddLineItem}>
          <Text style={[styles.addItemButtonText, styles.centerAligned]}>+ {t('transactions.addItemToInvoice')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.lineItems')}</Text>
        {lineItems.length === 0 ? (
          <Text style={[styles.emptyText, styles.centerAligned]}>{t('transactions.noItemsAdded')}</Text>
        ) : (
          lineItems.map((item, index) => (
            <View key={index} style={styles.lineItemCard}>
              <View style={styles.lineItemInfo}>
                <Text style={[styles.lineItemName, isRTL ? styles.rightAligned : styles.leftAligned]}>{item.item_name}</Text>
                <Text style={[styles.lineItemDetails, isRTL ? styles.rightAligned : styles.leftAligned]}>
                  {item.quantity} × ${formatCurrency(item.price)} = ${formatCurrency(item.extended_amount)}
                </Text>
              </View>
              <TouchableOpacity style={styles.removeButton} onPress={() => handleRemoveLineItem(index)}>
                <Text style={[styles.removeButtonText, styles.centerAligned]}>✕</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>

      <View style={styles.totalsSection}>
        <View style={[styles.totalRow, isRTL && { flexDirection: 'row-reverse' }]}>
          <Text style={[styles.totalLabel, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.subtotal')}:</Text>
          <Text style={[styles.totalValue, isRTL ? styles.rightAligned : styles.leftAligned]}>${formatCurrency(subtotal)}</Text>
        </View>
        <View style={[styles.totalRow, isRTL && { flexDirection: 'row-reverse' }]}>
          <Text style={[styles.totalLabel, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.vat')} (15%):</Text>
          <Text style={[styles.totalValue, isRTL ? styles.rightAligned : styles.leftAligned]}>${formatCurrency(vatAmount)}</Text>
        </View>
        <View style={[styles.totalRow, styles.grandTotalRow, isRTL && { flexDirection: 'row-reverse' }]}>
          <Text style={[styles.grandTotalLabel, isRTL ? styles.rightAligned : styles.leftAligned]}>{t('transactions.totalDue')}:</Text>
          <Text style={[styles.grandTotalValue, isRTL ? styles.rightAligned : styles.leftAligned]}>${formatCurrency(totalDue)}</Text>
        </View>
      </View>
      </ScrollView>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={loading || lineItems.length === 0}>
        {loading ? <ActivityIndicator color={COLORS.TEXT_WHITE} /> : <Text style={[styles.submitButtonText, styles.centerAligned]}>{t('transactions.createInvoice')}</Text>}
      </TouchableOpacity>

      <Modal visible={showDatePicker} animationType="slide" transparent={true} onRequestClose={() => setShowDatePicker(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.datePickerModal}>
            <Text style={[styles.modalTitle, styles.centerAligned]}>{t('transactions.selectInvoiceDate')}</Text>
            <DateTimePicker value={invoiceDate} mode="date" display="spinner" onChange={onDateChange} />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalCancelButton} onPress={() => setShowDatePicker(false)}>
                <Text style={[styles.modalCancelText, styles.centerAligned]}>{t('common.cancel')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalConfirmButton} onPress={handleDateConfirm}>
                <Text style={[styles.modalConfirmText, styles.centerAligned]}>{t('common.confirm')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CreateInvoiceScreen;
