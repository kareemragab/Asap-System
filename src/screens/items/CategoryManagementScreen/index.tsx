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
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../../hooks/useLanguage';
import { useRTL } from '../../../hooks/useRTL';
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../../../database/operations';
import { validateRequired } from '../../../utils/validation';
import { COLORS } from '../../../utils/colors';
import CustomHeader from '../../../components/CustomHeader';
import type { Category } from '../../../types';
import { styles } from './styles';
import type { CategoryManagementScreenProps, CategoryFormData } from './types';

const CategoryManagementScreen: React.FC<CategoryManagementScreenProps> = ({
  navigation,
}) => {
  const { t } = useLanguage();
  const isRTL = useRTL();
  const [categories, setCategories] = useState<Category[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<CategoryFormData>({ name: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCategories();
    const unsubscribe = navigation.addListener('focus', loadCategories);
    return unsubscribe;
  }, [navigation]);

  const loadCategories = async () => {
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('items.failedToLoadCategories'),
      });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadCategories();
    setRefreshing(false);
  };

  const handleAdd = () => {
    setEditingCategory(null);
    setFormData({ name: '' });
    setModalVisible(true);
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({ name: category.name });
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!validateRequired(formData.name)) {
      Toast.show({
        type: 'error',
        text1: t('validation.validationError'),
        text2: t('validation.nameRequired'),
      });
      return;
    }

    setLoading(true);
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, formData.name);
        Toast.show({
          type: 'success',
          text1: t('errors.success'),
          text2: t('items.categoryUpdated'),
        });
      } else {
        await createCategory(formData.name);
        Toast.show({
          type: 'success',
          text1: t('errors.success'),
          text2: t('items.categoryAdded'),
        });
      }
      setModalVisible(false);
      await loadCategories();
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

  const handleDelete = (category: Category) => {
    Alert.alert(t('items.deleteCategory'), t('items.deleteCategoryConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.delete'),
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteCategory(category.id);
            await loadCategories();
            Toast.show({
              type: 'success',
              text1: t('errors.success'),
              text2: t('items.categoryDeleted'),
            });
          } catch (error) {
            Toast.show({
              type: 'error',
              text1: t('errors.error'),
              text2: t('errors.somethingWentWrong'),
            });
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: Category }) => (
    <View style={styles.categoryCard}>
      <Text
        style={[
          styles.categoryName,
          isRTL ? styles.rightAligned : styles.leftAligned,
        ]}
      >
        {item.name}
      </Text>
      <View
        style={[
          styles.categoryActions,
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
      <CustomHeader title={t('items.categoryManagement')} />
      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Text style={[styles.addButtonText, styles.centerAligned]}>
          + {t('items.addCategory')}
        </Text>
      </TouchableOpacity>

      <FlatList
        data={categories}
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
            {t('items.noCategories')}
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
              {editingCategory
                ? t('items.editCategory')
                : t('items.addCategory')}
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder={t('items.categoryName')}
              placeholderTextColor={COLORS.TEXT_TERTIARY}
              value={formData.name}
              onChangeText={text => setFormData({ name: text })}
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

export default CategoryManagementScreen;
