import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import type { RootStackParamList } from '../../../types';

export type CustomerManagementScreenProps = NativeStackScreenProps<RootStackParamList, 'CustomerManagement'>;

export interface CustomerFormData {
  name: string;
  phone: string;
  email: string;
}

export interface CustomerFormErrors {
  name: string;
  phone: string;
  email: string;
}
