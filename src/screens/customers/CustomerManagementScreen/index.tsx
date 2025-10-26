import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../../hooks/useLanguage';
import { useRTL } from '../../../hooks/useRTL';
import {
  getAllCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from '../../../database/operations';
import {
  validateRequired,
  validatePhone,
  validateEmail,
} from '../../../utils/validation';
import { COLORS } from '../../../utils/colors';
import CustomHeader from '../../../components/CustomHeader';
import type { Customer } from '../../../types';
import { styles } from './styles';
import type {
  CustomerManagementScreenProps,
  CustomerFormData,
  CustomerFormErrors,
} from './types';

const CustomerManagementScreen: React.FC<CustomerManagementScreenProps> = ({
  navigation,
}) => {
  const { t } = useLanguage();
  const isRTL = useRTL();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState<CustomerFormData>({
    name: '',
    phone: '',
    email: '',
  });
  const [errors, setErrors] = useState<CustomerFormErrors>({
    name: '',
    phone: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCustomers();
    const unsubscribe = navigation.addListener('focus', loadCustomers);
    return unsubscribe;
  }, [navigation]);

  const loadCustomers = async () => {
    try {
      const data = await getAllCustomers();
      setCustomers(data);
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('customers.failedToLoadCustomers'),
      });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCustomers();
    setRefreshing(false);
  };

  const handleAdd = () => {
    setEditingCustomer(null);
    setFormData({ name: '', phone: '', email: '' });
    setErrors({ name: '', phone: '', email: '' });
    setModalVisible(true);
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      phone: customer.phone,
      email: customer.email || '',
    });
    setErrors({ name: '', phone: '', email: '' });
    setModalVisible(true);
  };

  const validate = (): boolean => {
    const newErrors: CustomerFormErrors = { name: '', phone: '', email: '' };
    let isValid = true;

    if (!validateRequired(formData.name)) {
      newErrors.name = t('validation.nameRequired');
      isValid = false;
    }

    if (!validateRequired(formData.phone)) {
      newErrors.phone = t('validation.phoneRequired');
      isValid = false;
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = t('validation.invalidPhone');
      isValid = false;
    }

    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = t('validation.invalidEmail');
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSave = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      if (editingCustomer) {
        await updateCustomer(
          editingCustomer.id,
          formData.name,
          formData.phone,
          formData.email || undefined,
        );
        Toast.show({
          type: 'success',
          text1: t('errors.success'),
          text2: t('customers.customerUpdated'),
        });
      } else {
        await createCustomer(
          formData.name,
          formData.phone,
          formData.email || undefined,
        );
        Toast.show({
          type: 'success',
          text1: t('errors.success'),
          text2: t('customers.customerAdded'),
        });
      }
      setModalVisible(false);
      await loadCustomers();
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('errors.somethingWentWrong'),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (customer: Customer) => {
    Alert.alert(
      t('customers.deleteCustomer'),
      t('customers.deleteCustomerConfirm'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteCustomer(customer.id);
              await loadCustomers();
              Toast.show({
                type: 'success',
                text1: t('errors.success'),
                text2: t('customers.customerDeleted'),
              });
            } catch (error) {
              Toast.show({
                type: 'error',
                text1: t('errors.error'),
                text2: t('customers.customerLinkedToInvoices'),
              });
            }
          },
        },
      ],
    );
  };

  const renderItem = ({ item }: { item: Customer }) => (
    <View style={styles.customerCard}>
      <View style={styles.customerInfo}>
        <Text
          style={[
            styles.customerName,
            isRTL ? styles.rightAligned : styles.leftAligned,
          ]}
        >
          {item.name}
        </Text>
        <View style={isRTL ? styles.row : styles.rowReverse}>
          <Text
            style={[
              styles.customerDetail,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            {item.phone}
          </Text>
          <Text
            style={[
              styles.customerDetail,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            {t('customers.phone')}:
          </Text>
        </View>
        {item.email ? (
          <View style={isRTL ? styles.row : styles.rowReverse}>
            <Text
              style={[
                styles.customerDetail,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {item.email}
            </Text>
            <Text
              style={[
                styles.customerDetail,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {t('customers.email')}:
            </Text>
          </View>
        ) : null}
      </View>
      <View
        style={[
          styles.customerActions,
          isRTL && { flexDirection: 'row-reverse' },
        ]}
      >
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => handleEdit(item)}
        >
          <Text style={[styles.editButtonText, styles.centerAligned]}>
            {t('common.edit')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item)}
        >
          <Text style={[styles.deleteButtonText, styles.centerAligned]}>
            {t('common.delete')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <CustomHeader title={t('customers.customerManagement')} />
      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Text style={[styles.addButtonText, styles.centerAligned]}>
          + {t('customers.addCustomer')}
        </Text>
      </TouchableOpacity>

      <FlatList
        data={customers}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.PRIMARY]}
            tintColor={COLORS.PRIMARY}
          />
        }
        ListEmptyComponent={
          <Text style={[styles.emptyText, styles.centerAligned]}>
            {t('customers.noCustomers')}
          </Text>
        }
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text
              style={[
                styles.modalTitle,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {editingCustomer
                ? t('customers.editCustomer')
                : t('customers.addCustomer')}
            </Text>

            <View style={styles.inputGroup}>
              <Text
                style={[
                  styles.label,
                  isRTL ? styles.rightAligned : styles.leftAligned,
                ]}
              >
                {t('customers.customerName')} *
              </Text>
              <TextInput
                style={[
                  styles.modalInput,
                  errors.name ? styles.inputError : null,
                ]}
                placeholder={t('customers.enterCustomerName')}
                placeholderTextColor={COLORS.TEXT_TERTIARY}
                value={formData.name}
                onChangeText={text => {
                  setFormData({ ...formData, name: text });
                  setErrors({ ...errors, name: '' });
                }}
                textAlign={isRTL ? 'right' : 'left'}
              />
              {errors.name ? (
                <Text
                  style={[
                    styles.errorText,
                    isRTL ? styles.rightAligned : styles.leftAligned,
                  ]}
                >
                  {errors.name}
                </Text>
              ) : null}
            </View>

            <View style={styles.inputGroup}>
              <Text
                style={[
                  styles.label,
                  isRTL ? styles.rightAligned : styles.leftAligned,
                ]}
              >
                {t('customers.phone')} *
              </Text>
              <TextInput
                style={[
                  styles.modalInput,
                  errors.phone ? styles.inputError : null,
                ]}
                placeholder={t('customers.enterPhone')}
                placeholderTextColor={COLORS.TEXT_TERTIARY}
                value={formData.phone}
                onChangeText={text => {
                  setFormData({ ...formData, phone: text });
                  setErrors({ ...errors, phone: '' });
                }}
                keyboardType="phone-pad"
                textAlign={isRTL ? 'right' : 'left'}
              />
              {errors.phone ? (
                <Text
                  style={[
                    styles.errorText,
                    isRTL ? styles.rightAligned : styles.leftAligned,
                  ]}
                >
                  {errors.phone}
                </Text>
              ) : null}
            </View>

            <View style={styles.inputGroup}>
              <Text
                style={[
                  styles.label,
                  isRTL ? styles.rightAligned : styles.leftAligned,
                ]}
              >
                {t('customers.email')} ({t('common.optional')})
              </Text>
              <TextInput
                style={[
                  styles.modalInput,
                  errors.email ? styles.inputError : null,
                ]}
                placeholder={t('customers.enterEmail')}
                placeholderTextColor={COLORS.TEXT_TERTIARY}
                value={formData.email}
                onChangeText={text => {
                  setFormData({ ...formData, email: text });
                  setErrors({ ...errors, email: '' });
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                textAlign={isRTL ? 'right' : 'left'}
              />
              {errors.email ? (
                <Text
                  style={[
                    styles.errorText,
                    isRTL ? styles.rightAligned : styles.leftAligned,
                  ]}
                >
                  {errors.email}
                </Text>
              ) : null}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={[styles.cancelButtonText, styles.centerAligned]}>
                  {t('common.cancel')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={COLORS.TEXT_WHITE} />
                ) : (
                  <Text style={[styles.saveButtonText, styles.centerAligned]}>
                    {t('common.save')}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CustomerManagementScreen;
