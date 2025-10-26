import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../types';

export type CategoryManagementScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'CategoryManagement'
>;

export interface CategoryFormData {
  name: string;
}
