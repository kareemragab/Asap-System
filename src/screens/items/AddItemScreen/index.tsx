import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../../hooks/useLanguage';
import { useRTL } from '../../../hooks/useRTL';
import { getAllCategories, createItem } from '../../../database/operations';
import {
  validateRequired,
  validateNumber,
  validatePositiveInteger,
} from '../../../utils/validation';
import { COLORS } from '../../../utils/colors';
import CustomHeader from '../../../components/CustomHeader';
import type { Category } from '../../../types';
import { styles } from './styles';
import type { AddItemScreenProps, ItemFormData, ItemFormErrors } from './types';

const AddItemScreen: React.FC<AddItemScreenProps> = ({ navigation }) => {
  const { t } = useLanguage();
  const isRTL = useRTL();

  const [formData, setFormData] = useState<ItemFormData>({
    name: '',
    categoryId: 0,
    price: '',
    quantity: '',
  });
  const [errors, setErrors] = useState<ItemFormErrors>({
    name: '',
    category: '',
    price: '',
    quantity: '',
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  const loadCategories = async () => {
    try {
      const data = await getAllCategories();
      setCategories(data);
      if (data.length > 0 && formData.categoryId === 0) {
        setFormData({ ...formData, categoryId: data[0].id });
      }
    } catch (error) {
      console.error('Failed to load categories:', error);
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('items.failedToLoadCategories'),
      });
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const validate = (): boolean => {
    const newErrors: ItemFormErrors = {
      name: '',
      category: '',
      price: '',
      quantity: '',
    };
    let isValid = true;

    if (!validateRequired(formData.name)) {
      newErrors.name = t('validation.nameRequired');
      isValid = false;
    }

    if (formData.categoryId === 0) {
      newErrors.category = t('validation.categoryRequired');
      isValid = false;
    }

    if (!validateRequired(formData.price)) {
      newErrors.price = t('validation.priceRequired');
      isValid = false;
    } else if (!validateNumber(formData.price)) {
      newErrors.price = t('validation.priceInvalid');
      isValid = false;
    }

    if (!validateRequired(formData.quantity)) {
      newErrors.quantity = t('validation.quantityRequired');
      isValid = false;
    } else if (!validatePositiveInteger(formData.quantity)) {
      newErrors.quantity = t('validation.quantityInvalid');
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      await createItem(
        formData.name,
        formData.categoryId,
        parseFloat(formData.price),
        parseInt(formData.quantity, 10),
      );

      Toast.show({
        type: 'success',
        text1: t('errors.success'),
        text2: t('items.itemAdded'),
      });
      navigation.goBack();
    } catch (error) {
      console.error('Failed to add item:', error);
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('items.failedToAddItem'),
      });
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: keyof ItemFormData, value: string | number) => {
    setFormData({ ...formData, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  return (
    <View style={styles.container}>
      <CustomHeader title={t('items.addItem')} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text
              style={[
                styles.label,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {t('items.itemName')} <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              placeholder={t('items.itemName')}
              placeholderTextColor={COLORS.TEXT_TERTIARY}
              value={formData.name}
              onChangeText={text => updateField('name', text)}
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
              {t('items.category')} <Text style={styles.required}>*</Text>
            </Text>
            <View
              style={[
                styles.pickerContainer,
                errors.category && styles.inputError,
              ]}
            >
              <Picker
                selectedValue={formData.categoryId}
                onValueChange={value => {
                  if (value !== 0) {
                    updateField('categoryId', value);
                  }
                }}
                enabled={categories.length > 0}
              >
                {categories.length === 0 ? (
                  <Picker.Item
                    label={t('items.noCategories')}
                    value={0}
                    enabled={false}
                  />
                ) : (
                  categories.map(cat => (
                    <Picker.Item key={cat.id} label={cat.name} value={cat.id} />
                  ))
                )}
              </Picker>
            </View>
            {errors.category ? (
              <Text
                style={[
                  styles.errorText,
                  isRTL ? styles.rightAligned : styles.leftAligned,
                ]}
              >
                {errors.category}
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
              {t('items.price')} <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.price && styles.inputError]}
              placeholder="0.00"
              placeholderTextColor={COLORS.TEXT_TERTIARY}
              value={formData.price}
              onChangeText={text => updateField('price', text)}
              keyboardType="decimal-pad"
              textAlign={isRTL ? 'right' : 'left'}
            />
            {errors.price ? (
              <Text
                style={[
                  styles.errorText,
                  isRTL ? styles.rightAligned : styles.leftAligned,
                ]}
              >
                {errors.price}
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
              {t('items.quantity')} <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.input, errors.quantity && styles.inputError]}
              placeholder="0"
              placeholderTextColor={COLORS.TEXT_TERTIARY}
              value={formData.quantity}
              onChangeText={text => updateField('quantity', text)}
              keyboardType="number-pad"
              textAlign={isRTL ? 'right' : 'left'}
            />
            {errors.quantity ? (
              <Text
                style={[
                  styles.errorText,
                  isRTL ? styles.rightAligned : styles.leftAligned,
                ]}
              >
                {errors.quantity}
              </Text>
            ) : null}
          </View>

          <TouchableOpacity
            style={[
              styles.submitButton,
              loading && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.TEXT_WHITE} />
            ) : (
              <Text style={[styles.submitButtonText, styles.centerAligned]}>
                {t('items.addItem')}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default AddItemScreen;
