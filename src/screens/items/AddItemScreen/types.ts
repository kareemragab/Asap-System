import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../types';

export type AddItemScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'AddItem'
>;

export interface ItemFormData {
  name: string;
  categoryId: number;
  price: string;
  quantity: string;
}
export interface ItemFormErrors {
  name: string;
  category: string;
  price: string;
  quantity: string;
}
