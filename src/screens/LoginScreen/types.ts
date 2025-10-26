import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

export type LoginScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Login'
>;

export interface LoginFormData {
  email: string;
  password: string;
}

export interface LoginFormErrors {
  email: string;
  password: string;
}
