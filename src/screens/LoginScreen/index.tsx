import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { useLanguage } from '../../hooks/useLanguage';
import { useRTL } from '../../hooks/useRTL';
import { useAuthStore } from '../../store';
import { authenticateUser } from '../../database/operations';
import { validateEmail, validateRequired } from '../../utils/validation';
import { DEFAULT_USER, LANGUAGES } from '../../utils/constants';
import { COLORS } from '../../utils/colors';
import { styles } from './styles';
import type { LoginScreenProps, LoginFormData, LoginFormErrors } from './types';

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const { language, changeLanguage, t } = useLanguage();
  const isRTL = useRTL();
  const login = useAuthStore(state => state.login);
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<LoginFormErrors>({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validate = (): boolean => {
    const newErrors: LoginFormErrors = { email: '', password: '' };
    let isValid = true;

    if (!validateRequired(formData.email)) {
      newErrors.email = t('validation.emailRequired');
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = t('validation.emailInvalid');
      isValid = false;
    }

    if (!validateRequired(formData.password)) {
      newErrors.password = t('validation.passwordRequired');
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = async () => {
    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      const user = await authenticateUser(formData.email, formData.password);

      if (user) {
        login(user);
        navigation.replace('Home');
      } else {
        Toast.show({
          type: 'error',
          text1: t('auth.loginFailed'),
          text2: t('auth.invalidCredentials'),
        });
      }
    } catch (error) {
      console.error('Login error:', error);
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('auth.loginError'),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEmailChange = (text: string) => {
    setFormData({ ...formData, email: text });
    setErrors({ ...errors, email: '' });
  };

  const handlePasswordChange = (text: string) => {
    setFormData({ ...formData, password: text });
    setErrors({ ...errors, password: '' });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLanguageChange = async (languageCode: string) => {
    try {
      await changeLanguage(languageCode);
    } catch (error) {
      console.error('Error changing language:', error);
      Toast.show({
        type: 'error',
        text1: t('errors.error'),
        text2: t('errors.somethingWentWrong'),
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        {/* Language Switcher */}
        <View style={styles.languageSwitcher}>
          <TouchableOpacity
            style={[
              styles.languageButton,
              language === LANGUAGES.ENGLISH && styles.languageButtonActive,
            ]}
            onPress={() => handleLanguageChange(LANGUAGES.ENGLISH)}
          >
            <Text
              style={[
                styles.languageButtonText,
                language === LANGUAGES.ENGLISH &&
                  styles.languageButtonTextActive,
              ]}
            >
              English
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.languageButton,
              language === LANGUAGES.ARABIC && styles.languageButtonActive,
            ]}
            onPress={() => handleLanguageChange(LANGUAGES.ARABIC)}
          >
            <Text
              style={[
                styles.languageButtonText,
                language === LANGUAGES.ARABIC &&
                  styles.languageButtonTextActive,
              ]}
            >
              العربية
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.logoContainer}>
          <Text style={styles.title}>{t('common.appName')}</Text>
          <Text style={styles.subtitle}>{t('auth.signInToContinue')}</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>
            {t('auth.email')}
          </Text>
          <TextInput
            style={[styles.input, errors.email ? styles.inputError : null]}
            placeholder={t('auth.email')}
            placeholderTextColor={COLORS.TEXT_TERTIARY}
            value={formData.email}
            onChangeText={handleEmailChange}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            textAlign={isRTL ? 'right' : 'left'}
          />
          {errors.email ? (
            <Text style={styles.errorText}>{errors.email}</Text>
          ) : null}
        </View>

        {/* Password Input */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { textAlign: isRTL ? 'right' : 'left' }]}>
            {t('auth.password')}
          </Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={[
                styles.passwordInput,
                errors.password ? styles.inputError : null,
                isRTL
                  ? { paddingLeft: 72, paddingRight: 18 }
                  : { paddingRight: 72, paddingLeft: 18 },
              ]}
              placeholder={t('auth.password')}
              placeholderTextColor={COLORS.TEXT_TERTIARY}
              value={formData.password}
              onChangeText={handlePasswordChange}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoComplete="password"
              textContentType="password"
              textAlign={isRTL ? 'right' : 'left'}
            />
            <TouchableOpacity
              style={[
                styles.eyeButton,
                isRTL
                  ? { left: 12, right: undefined }
                  : { right: 12, left: undefined },
              ]}
              onPress={togglePasswordVisibility}
              activeOpacity={0.7}
            >
              <Text style={styles.eyeIconText}>
                {showPassword ? t('auth.hide') : t('auth.show')}
              </Text>
            </TouchableOpacity>
          </View>
          {errors.password ? (
            <Text style={styles.errorText}>{errors.password}</Text>
          ) : null}
        </View>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.TEXT_WHITE} />
          ) : (
            <Text style={styles.loginButtonText}>{t('auth.login')}</Text>
          )}
        </TouchableOpacity>

        <View style={styles.hintContainer}>
          <Text style={styles.hintText}>{t('auth.defaultCredentials')}</Text>
          <Text style={styles.hintCredential}>
            {DEFAULT_USER.EMAIL} / {DEFAULT_USER.PASSWORD}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default LoginScreen;
