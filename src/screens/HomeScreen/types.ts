import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types';

export type HomeScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

export interface DashboardSummary {
  totalItems: number;
  totalInvoices: number;
  totalCustomers: number;
}

export interface MenuItem {
  id: string;
  labelKey: string;
  icon: string;
  screen: keyof RootStackParamList;
}
