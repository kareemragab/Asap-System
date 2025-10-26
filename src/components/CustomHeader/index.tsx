import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRTL } from '../../hooks/useRTL';
import { styles } from './styles';

interface CustomHeaderProps {
  title: string;
  showBackButton?: boolean;
  rightComponent?: React.ReactNode;
}

const CustomHeader: React.FC<CustomHeaderProps> = ({
  title,
  showBackButton,
  rightComponent,
}) => {
  const navigation = useNavigation();
  const isRTL = useRTL();

  const canGoBack = navigation.canGoBack();
  const shouldShowBackButton =
    showBackButton !== undefined ? showBackButton : canGoBack;

  const handleBackPress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={[styles.container, isRTL && styles.containerRTL]}>
        <View style={styles.leftSection}>
          {shouldShowBackButton ? (
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackPress}
              activeOpacity={0.7}
            >
              <Text style={styles.backButtonIcon}>{isRTL ? '→' : '←'}</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.backButton} />
          )}
        </View>

        <View style={styles.centerSection}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>

        <View style={styles.rightSection}>
          {rightComponent || <View style={styles.backButton} />}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CustomHeader;
