import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../hooks/useLanguage';
import { useRTL } from '../../hooks/useRTL';
import { useAuthStore } from '../../store';
import { LANGUAGES, MIN_PASSWORD_LENGTH } from '../../utils/constants';
import CustomHeader from '../../components/CustomHeader';
import { styles } from './styles';
import type {
  SettingsScreenProps,
  ChangePasswordFormData,
  LanguageOption,
  SettingItem,
} from './types';

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: LANGUAGES.ENGLISH, label: 'English', flag: '🇺🇸' },
  { code: LANGUAGES.ARABIC, label: 'العربية', flag: '🇸🇦' },
];

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const { language, changeLanguage, t } = useLanguage();
  const isRTL = useRTL();
  const logout = useAuthStore(state => state.logout);
  const user = useAuthStore(state => state.user);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState<ChangePasswordFormData>({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [passwordErrors, setPasswordErrors] = useState<
    Partial<ChangePasswordFormData>
  >({});

  const handleLanguageChange = async (languageCode: string) => {
    try {
      await changeLanguage(languageCode);
      setShowLanguageModal(false);
      Toast.show({
        type: 'success',
        text1: t('settings.languageChanged'),
      });
    } catch (error) {
      console.error('Error changing language:', error);
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('errors.somethingWentWrong'),
      });
    }
  };

  const getCurrentLanguageName = (): string => {
    const option = LANGUAGE_OPTIONS.find(opt => opt.code === language);
    return option ? option.label : '';
  };

  const validatePasswordForm = (): boolean => {
    const errors: Partial<ChangePasswordFormData> = {};

    if (!passwordForm.oldPassword) {
      errors.oldPassword = t('validation.passwordRequired');
    }

    if (!passwordForm.newPassword) {
      errors.newPassword = t('validation.passwordRequired');
    } else if (passwordForm.newPassword.length < MIN_PASSWORD_LENGTH) {
      errors.newPassword = t('auth.passwordTooShort');
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errors.confirmPassword = t('auth.passwordsDoNotMatch');
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePasswordChange = () => {
    if (!validatePasswordForm()) {
      return;
    }

    if (user && passwordForm.oldPassword !== user.password) {
      Toast.show({
        type: 'error',
        text1: t('auth.passwordChangeFailed'),
        text2: t('auth.invalidCredentials'),
      });
      return;
    }

    Toast.show({
      type: 'success',
      text1: t('auth.passwordChanged'),
    });

    setPasswordForm({
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setPasswordErrors({});
    setShowPasswordModal(false);
  };

  const handleCancelPasswordChange = () => {
    setPasswordForm({
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setPasswordErrors({});
    setShowPasswordModal(false);
  };

  const handleSignOut = () => {
    logout();
    Toast.show({
      type: 'success',
      text1: t('auth.signOut'),
    });
    navigation.replace('Login');
  };

  const accountSettings: SettingItem[] = [
    {
      id: 'changePassword',
      labelKey: 'auth.changePassword',
      icon: '🔐',
      onPress: () => setShowPasswordModal(true),
    },
    {
      id: 'signOut',
      labelKey: 'auth.signOut',
      icon: '🚪',
      onPress: handleSignOut,
      textColor: 'error',
    },
  ];

  const renderSettingItem = (item: SettingItem, isLast: boolean) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.settingItem,
        isLast && styles.settingItemLast,
        isRTL && styles.settingItemRTL,
      ]}
      onPress={item.onPress}
    >
      <View style={styles.settingIcon}>
        <Text style={[styles.settingIconText, styles.centerAligned]}>
          {item.icon}
        </Text>
      </View>
      <Text
        style={[
          styles.settingLabel,
          item.textColor === 'error' && { color: '#ef4444' },
          isRTL ? styles.rightAligned : styles.leftAligned,
        ]}
      >
        {t(item.labelKey)}
      </Text>
      <Text style={[styles.chevron, styles.centerAligned]}>
        {isRTL ? '‹' : '›'}
      </Text>
    </TouchableOpacity>
  );

  const renderLanguageModal = () => (
    <Modal
      visible={showLanguageModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowLanguageModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={[styles.modalTitle, styles.centerAligned]}>
            {t('settings.selectLanguage')}
          </Text>

          {LANGUAGE_OPTIONS.map(option => (
            <TouchableOpacity
              key={option.code}
              style={[
                styles.languageOption,
                language === option.code && styles.languageOptionSelected,
              ]}
              onPress={() => handleLanguageChange(option.code)}
            >
              <Text style={[styles.languageFlag, styles.centerAligned]}>
                {option.flag}
              </Text>
              <Text
                style={[
                  styles.languageName,
                  language === option.code && styles.languageNameSelected,
                  styles.centerAligned,
                ]}
              >
                {option.label}
              </Text>
              {language === option.code && (
                <Text style={[styles.checkmark, styles.centerAligned]}>✓</Text>
              )}
            </TouchableOpacity>
          ))}

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowLanguageModal(false)}
            >
              <Text style={[styles.cancelButtonText, styles.centerAligned]}>
                {t('common.cancel')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderPasswordModal = () => (
    <Modal
      visible={showPasswordModal}
      transparent={true}
      animationType="fade"
      onRequestClose={handleCancelPasswordChange}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={[styles.modalTitle, styles.centerAligned]}>
            {t('settings.changePasswordTitle')}
          </Text>

          <View style={styles.inputContainer}>
            <Text
              style={[
                styles.inputLabel,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {t('auth.oldPassword')}
            </Text>
            <TextInput
              style={[
                styles.input,
                passwordErrors.oldPassword && styles.inputError,
              ]}
              value={passwordForm.oldPassword}
              onChangeText={text =>
                setPasswordForm({ ...passwordForm, oldPassword: text })
              }
              placeholder={t('settings.enterOldPassword')}
              secureTextEntry
              autoCapitalize="none"
              textAlign={isRTL ? 'right' : 'left'}
            />
            {passwordErrors.oldPassword && (
              <Text
                style={[
                  styles.errorText,
                  isRTL ? styles.rightAligned : styles.leftAligned,
                ]}
              >
                {passwordErrors.oldPassword}
              </Text>
            )}
          </View>

          <View style={styles.inputContainer}>
            <Text
              style={[
                styles.inputLabel,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {t('auth.newPassword')}
            </Text>
            <TextInput
              style={[
                styles.input,
                passwordErrors.newPassword && styles.inputError,
              ]}
              value={passwordForm.newPassword}
              onChangeText={text =>
                setPasswordForm({ ...passwordForm, newPassword: text })
              }
              placeholder={t('settings.enterNewPassword')}
              secureTextEntry
              autoCapitalize="none"
              textAlign={isRTL ? 'right' : 'left'}
            />
            {passwordErrors.newPassword && (
              <Text
                style={[
                  styles.errorText,
                  isRTL ? styles.rightAligned : styles.leftAligned,
                ]}
              >
                {passwordErrors.newPassword}
              </Text>
            )}
          </View>

          <View style={styles.inputContainer}>
            <Text
              style={[
                styles.inputLabel,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {t('auth.confirmPassword')}
            </Text>
            <TextInput
              style={[
                styles.input,
                passwordErrors.confirmPassword && styles.inputError,
              ]}
              value={passwordForm.confirmPassword}
              onChangeText={text =>
                setPasswordForm({ ...passwordForm, confirmPassword: text })
              }
              placeholder={t('settings.confirmNewPassword')}
              secureTextEntry
              autoCapitalize="none"
              textAlign={isRTL ? 'right' : 'left'}
            />
            {passwordErrors.confirmPassword && (
              <Text
                style={[
                  styles.errorText,
                  isRTL ? styles.rightAligned : styles.leftAligned,
                ]}
              >
                {passwordErrors.confirmPassword}
              </Text>
            )}
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.button}
              onPress={handlePasswordChange}
            >
              <Text style={[styles.buttonText, styles.centerAligned]}>
                {t('common.save')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={handleCancelPasswordChange}
            >
              <Text style={[styles.cancelButtonText, styles.centerAligned]}>
                {t('common.cancel')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <CustomHeader title={t('settings.settings')} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text
          style={[
            styles.sectionTitle,
            isRTL ? styles.rightAligned : styles.leftAligned,
          ]}
        >
          {t('settings.preferences')}
        </Text>
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.settingItem, isRTL && styles.settingItemRTL]}
            onPress={() => setShowLanguageModal(true)}
          >
            <View style={styles.settingIcon}>
              <Text style={[styles.settingIconText, styles.centerAligned]}>
                🌐
              </Text>
            </View>
            <Text
              style={[
                styles.settingLabel,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {t('settings.language')}
            </Text>
            <Text
              style={[
                styles.languageValue,
                isRTL ? styles.rightAligned : styles.leftAligned,
              ]}
            >
              {getCurrentLanguageName()}
            </Text>
            <Text style={[styles.chevron, styles.centerAligned]}>
              {isRTL ? '‹' : '›'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text
          style={[
            styles.sectionTitle,
            isRTL ? styles.rightAligned : styles.leftAligned,
          ]}
        >
          {t('settings.account')}
        </Text>
        <View style={styles.section}>
          {accountSettings.map((item, index) =>
            renderSettingItem(item, index === accountSettings.length - 1),
          )}
        </View>
      </ScrollView>

      {renderLanguageModal()}
      {renderPasswordModal()}
    </View>
  );
};

export default SettingsScreen;
