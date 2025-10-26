import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../types';

export type InventoryScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Inventory'
>;

export interface InventoryStats {
  totalValue: number;
  totalItems: number;
  lowStockCount: number;
}
