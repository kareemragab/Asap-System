import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../hooks/useLanguage';
import { useRTL } from '../../hooks/useRTL';
import { getDashboardSummary } from '../../database/operations';
import { COLORS } from '../../utils/colors';
import CustomHeader from '../../components/CustomHeader';
import { styles } from './styles';
import type { HomeScreenProps, DashboardSummary, MenuItem } from './types';

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { t } = useLanguage();
  const isRTL = useRTL();
  const [summary, setSummary] = useState<DashboardSummary>({
    totalItems: 0,
    totalInvoices: 0,
    totalCustomers: 0,
  });
  const [refreshing, setRefreshing] = useState(false);
  const loadSummary = async () => {
    try {
      const data = await getDashboardSummary();
      setSummary(data);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('transactions.failedToLoadData'),
      });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSummary();
    setRefreshing(false);
  };

  useEffect(() => {
    loadSummary();
    const unsubscribe = navigation.addListener('focus', () => {
      loadSummary();
    });
    return unsubscribe;
  }, [navigation]);

  const itemMenuItems: MenuItem[] = [
    {
      id: 'addItem',
      labelKey: 'home.addItem',
      icon: '➕',
      screen: 'AddItem',
    },
    {
      id: 'itemList',
      labelKey: 'home.itemList',
      icon: '📋',
      screen: 'ItemList',
    },
    {
      id: 'itemCategory',
      labelKey: 'home.itemCategory',
      icon: '📁',
      screen: 'CategoryManagement',
    },
    {
      id: 'inventory',
      labelKey: 'home.inventory',
      icon: '📦',
      screen: 'Inventory',
    },
  ];

  const transactionMenuItems: MenuItem[] = [
    {
      id: 'createInvoice',
      labelKey: 'transactions.createInvoice',
      icon: '📝',
      screen: 'CreateInvoice',
    },
    {
      id: 'invoiceList',
      labelKey: 'transactions.invoiceList',
      icon: '📄',
      screen: 'InvoiceList',
    },
  ];

  const renderMenuButton = (item: MenuItem) => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuButton}
      onPress={() => navigation.navigate(item.screen)}
    >
      <Text style={styles.menuIcon}>{item.icon}</Text>
      <Text style={styles.menuButtonText}>{t(item.labelKey)}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <CustomHeader title={t('home.dashboard')} showBackButton={false} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[COLORS.PRIMARY]}
            tintColor={COLORS.PRIMARY}
          />
        }
      >
        <View style={styles.welcomeSection}>
          <Text
            style={[
              styles.welcomeText,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            {t('home.welcomeMessage')}
          </Text>
        </View>

        <View
          style={[
            styles.summaryContainer,
            isRTL && { flexDirection: 'row-reverse' },
          ]}
        >
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{summary.totalItems}</Text>
            <Text style={styles.summaryLabel}>{t('home.totalItems')}</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{summary.totalInvoices}</Text>
            <Text style={styles.summaryLabel}>{t('home.totalInvoices')}</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{summary.totalCustomers}</Text>
            <Text style={styles.summaryLabel}>{t('home.totalCustomers')}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            {t('home.itemMenu')}
          </Text>
          <View
            style={[styles.menuGrid, isRTL && { flexDirection: 'row-reverse' }]}
          >
            {itemMenuItems.map(renderMenuButton)}
          </View>
        </View>

        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            {t('home.customerManagement')}
          </Text>
          <TouchableOpacity
            style={styles.fullWidthButton}
            onPress={() => navigation.navigate('CustomerManagement')}
          >
            <Text style={styles.fullWidthButtonIcon}>👥</Text>
            <Text
              style={[
                styles.fullWidthButtonText,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {t('home.manageCustomers')}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            {t('home.transactionMenu')}
          </Text>
          <View
            style={[styles.menuGrid, isRTL && { flexDirection: 'row-reverse' }]}
          >
            {transactionMenuItems.map(renderMenuButton)}
          </View>
        </View>

        <View style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              isRTL ? styles.rightAligned : styles.leftAligned,
            ]}
          >
            {t('home.settings')}
          </Text>
          <TouchableOpacity
            style={styles.fullWidthButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={styles.fullWidthButtonIcon}>⚙️</Text>
            <Text
              style={[
                styles.fullWidthButtonText,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {t('settings.settings')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
