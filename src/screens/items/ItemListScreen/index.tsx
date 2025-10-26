import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Modal,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../../hooks/useLanguage';
import { useRTL } from '../../../hooks/useRTL';
import {
  getAllItems,
  getAllCategories,
  updateItem,
  deleteItem,
} from '../../../database/operations';
import {
  validateRequired,
  validateNumber,
  validatePositiveInteger,
} from '../../../utils/validation';
import { COLORS } from '../../../utils/colors';
import CustomHeader from '../../../components/CustomHeader';
import type { Item, Category } from '../../../types';
import { styles } from './styles';
import type { ItemListScreenProps, ItemFormData } from './types';

const ItemListScreen: React.FC<ItemListScreenProps> = ({ navigation }) => {
  const { t } = useLanguage();
  const isRTL = useRTL();

  const [items, setItems] = useState<Item[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [formData, setFormData] = useState<ItemFormData>({
    name: '',
    categoryId: 0,
    price: '',
    quantity: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
    const unsubscribe = navigation.addListener('focus', () => {
      loadData();
    });
    return unsubscribe;
  }, [navigation]);

  const loadData = async () => {
    try {
      const [itemsData, categoriesData] = await Promise.all([
        getAllItems(),
        getAllCategories(),
      ]);
      setItems(itemsData);
      setCategories(categoriesData);
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('items.failedToLoadItems'),
      });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleEdit = (item: Item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      categoryId: item.category_id,
      price: item.price.toString(),
      quantity: item.quantity.toString(),
    });
    setModalVisible(true);
  };

  const handleUpdate = async () => {
    if (!editingItem) return;

    if (
      !validateRequired(formData.name) ||
      !validateNumber(formData.price) ||
      !validatePositiveInteger(formData.quantity)
    ) {
      Toast.show({
        type: 'error',
        text1: t('validation.validationError'),
        text2: t('errors.invalidInput'),
      });
      return;
    }

    setLoading(true);
    try {
      await updateItem(
        editingItem.id,
        formData.name,
        formData.categoryId,
        parseFloat(formData.price),
        parseInt(formData.quantity, 10),
      );
      Toast.show({
        type: 'success',
        text1: t('errors.success'),
        text2: t('items.itemUpdated'),
      });
      setModalVisible(false);
      await loadData();
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('items.failedToUpdateItem'),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (item: Item) => {
    Alert.alert(
      t('common.delete'),
      t('items.deleteItemConfirm', { name: item.name }),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteItem(item.id);
              await loadData();
              Toast.show({
                type: 'success',
                text1: t('errors.success'),
                text2: t('items.itemDeleted'),
              });
            } catch (error) {
              Toast.show({
                type: 'error',
                text1: t('errors.error'),
                text2: t('items.failedToDeleteItem'),
              });
            }
          },
        },
      ],
    );
  };

  const renderItem = ({ item }: { item: Item }) => (
    <View style={styles.itemCard}>
      <View style={styles.itemHeader}>
        <Text
          style={[
            styles.itemName,
            isRTL ? styles.rightAligned : styles.leftAligned,
          ]}
        >
          {item.name}
        </Text>
        <Text
          style={[
            styles.itemCategory,
            isRTL ? styles.rightAligned : styles.leftAligned,
          ]}
        >
          {item.category_name}
        </Text>
      </View>
      <View
        style={[styles.itemDetails, isRTL && { flexDirection: 'row-reverse' }]}
      >
        <Text
          style={[
            styles.itemPrice,
            isRTL ? styles.rightAligned : styles.leftAligned,
          ]}
        >
          {t('items.price')}: ${item.price.toFixed(2)}
        </Text>
        <Text
          style={[
            styles.itemQuantity,
            isRTL ? styles.rightAligned : styles.leftAligned,
          ]}
        >
          {t('items.quantity')}: {item.quantity}
        </Text>
      </View>
      <View
        style={[styles.itemActions, isRTL && { flexDirection: 'row-reverse' }]}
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
      <CustomHeader title={t('items.itemList')} />
      <FlatList
        data={items}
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
            {t('items.noItems')}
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
              {t('common.edit')} {t('items.itemName')}
            </Text>

            <TextInput
              style={styles.modalInput}
              placeholder={t('items.itemName')}
              placeholderTextColor={COLORS.TEXT_TERTIARY}
              value={formData.name}
              onChangeText={text => setFormData({ ...formData, name: text })}
              textAlign={isRTL ? 'right' : 'left'}
            />

            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={formData.categoryId}
                onValueChange={value =>
                  setFormData({ ...formData, categoryId: value })
                }
              >
                {categories.map(cat => (
                  <Picker.Item key={cat.id} label={cat.name} value={cat.id} />
                ))}
              </Picker>
            </View>

            <TextInput
              style={styles.modalInput}
              placeholder={t('items.price')}
              placeholderTextColor={COLORS.TEXT_TERTIARY}
              value={formData.price}
              onChangeText={text => setFormData({ ...formData, price: text })}
              keyboardType="decimal-pad"
              textAlign={isRTL ? 'right' : 'left'}
            />

            <TextInput
              style={styles.modalInput}
              placeholder={t('items.quantity')}
              placeholderTextColor={COLORS.TEXT_TERTIARY}
              value={formData.quantity}
              onChangeText={text =>
                setFormData({ ...formData, quantity: text })
              }
              keyboardType="number-pad"
              textAlign={isRTL ? 'right' : 'left'}
            />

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
                onPress={handleUpdate}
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

export default ItemListScreen;
