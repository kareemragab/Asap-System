import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

export type SettingsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Settings'
>;

export interface ChangePasswordFormData {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface LanguageOption {
  code: string;
  label: string;
  flag: string;
}

export interface SettingItem {
  id: string;
  labelKey: string;
  icon: string;
  onPress: () => void;
  textColor?: string;
}
