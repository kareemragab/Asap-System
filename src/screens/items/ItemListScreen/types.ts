import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../types';

export type ItemListScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ItemList'
>;

export interface ItemFormData {
  name: string;
  categoryId: number;
  price: string;
  quantity: string;
}
