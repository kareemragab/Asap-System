import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, RefreshControl } from 'react-native';
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../../hooks/useLanguage';
import { useRTL } from '../../../hooks/useRTL';
import { getAllItems } from '../../../database/operations';
import { COLORS } from '../../../utils/colors';
import { LOW_STOCK_THRESHOLD } from '../../../utils/constants';
import CustomHeader from '../../../components/CustomHeader';
import type { Item } from '../../../types';
import { styles } from './styles';
import type { InventoryScreenProps, InventoryStats } from './types';

const InventoryScreen: React.FC<InventoryScreenProps> = ({ navigation }) => {
  const { t } = useLanguage();
  const isRTL = useRTL();
  const [items, setItems] = useState<Item[]>([]);
  const [stats, setStats] = useState<InventoryStats>({
    totalValue: 0,
    totalItems: 0,
    lowStockCount: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadInventory();
    const unsubscribe = navigation.addListener('focus', loadInventory);
    return unsubscribe;
  }, [navigation]);

  const loadInventory = async () => {
    try {
      const data = await getAllItems();
      setItems(data);

      const totalValue = data.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
      const lowStockCount = data.filter(
        item => item.quantity < LOW_STOCK_THRESHOLD && item.quantity > 0,
      ).length;

      setStats({
        totalValue,
        totalItems: data.length,
        lowStockCount,
      });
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
    await loadInventory();
    setRefreshing(false);
  };

  const getStockStatus = (quantity: number) => {
    if (quantity === 0)
      return { label: t('items.outOfStock'), color: COLORS.ERROR };
    if (quantity < LOW_STOCK_THRESHOLD)
      return { label: t('items.lowStock'), color: COLORS.WARNING };
    return { label: t('items.inStock'), color: COLORS.SUCCESS };
  };

  const renderItem = ({ item }: { item: Item }) => {
    const stockStatus = getStockStatus(item.quantity);
    const stockValue = item.price * item.quantity;

    return (
      <View style={styles.itemCard}>
        <View
          style={[styles.itemHeader, isRTL && { flexDirection: 'row-reverse' }]}
        >
          <Text
            style={[
              styles.itemName,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            {item.name}
          </Text>
          <View
            style={[styles.stockBadge, { backgroundColor: stockStatus.color }]}
          >
            <Text style={[styles.stockBadgeText, styles.centerAligned]}>
              {stockStatus.label}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.itemDetails,
            isRTL && { flexDirection: 'row-reverse' },
          ]}
        >
          <Text
            style={[
              styles.itemDetail,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            {t('items.quantity')}: {item.quantity} | {t('items.price')}: $
            {item.price.toFixed(2)}
          </Text>
          <Text
            style={[
              styles.itemValue,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            ${stockValue.toFixed(2)}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <CustomHeader title={t('items.inventory')} />
      <View style={styles.header}>
        <Text
          style={[
            styles.headerTitle,
            isRTL ? styles.rightAligned : styles.leftAligned,
          ]}
        >
          {t('items.totalInventoryValue')}
        </Text>
        <View
          style={[styles.statsRow, isRTL && { flexDirection: 'row-reverse' }]}
        >
          <View style={styles.statBox}>
            <Text style={[styles.statLabel, styles.centerAligned]}>
              {t('home.totalItems')}
            </Text>
            <Text style={[styles.statValue, styles.centerAligned]}>
              {stats.totalItems}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statLabel, styles.centerAligned]}>
              {t('items.lowStock')}
            </Text>
            <Text style={[styles.statValue, styles.centerAligned]}>
              {stats.lowStockCount}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statLabel, styles.centerAligned]}>
              {t('items.stockValue')}
            </Text>
            <Text style={[styles.statValue, styles.centerAligned]}>
              ${stats.totalValue.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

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
    </View>
  );
};

export default InventoryScreen;
