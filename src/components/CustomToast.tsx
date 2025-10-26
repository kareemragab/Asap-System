import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BaseToast, ErrorToast, InfoToast } from 'react-native-toast-message';
import { wp, hp } from '../utils/responsive';
import { COLORS } from '../utils/colors';
import { FONTS, FONT_WEIGHTS } from '../utils/fonts';
import { FONT_SIZES } from '../utils/fontSizes';
import { BORDER_RADIUS } from '../utils/constants';
import i18next from 'i18next';

export const toastConfig = {
  success: (props: any) => {
    const isRTL = i18next.language === 'ar';
    return (
      <BaseToast
        {...props}
        style={styles.successToast}
        contentContainerStyle={styles.contentContainer}
        text1Style={[styles.text1, { textAlign: isRTL ? 'right' : 'left' }]}
        text2Style={[styles.text2, { textAlign: isRTL ? 'right' : 'left' }]}
        text1NumberOfLines={2}
        text2NumberOfLines={3}
        renderLeadingIcon={() => (
          <View style={styles.iconContainer}>
            <Text style={styles.successIcon}>✓</Text>
          </View>
        )}
      />
    );
  },

  /**
   * Error toast (red with X mark)
   */
  error: (props: any) => {
    const isRTL = i18next.language === 'ar';
    return (
      <ErrorToast
        {...props}
        style={styles.errorToast}
        contentContainerStyle={styles.contentContainer}
        text1Style={[styles.text1, { textAlign: isRTL ? 'right' : 'left' }]}
        text2Style={[styles.text2, { textAlign: isRTL ? 'right' : 'left' }]}
        text1NumberOfLines={2}
        text2NumberOfLines={3}
        renderLeadingIcon={() => (
          <View style={styles.iconContainer}>
            <Text style={styles.errorIcon}>✕</Text>
          </View>
        )}
      />
    );
  },

  /**
   * Info toast (blue with info icon)
   */
  info: (props: any) => {
    const isRTL = i18next.language === 'ar';
    return (
      <InfoToast
        {...props}
        style={styles.infoToast}
        contentContainerStyle={styles.contentContainer}
        text1Style={[styles.text1, { textAlign: isRTL ? 'right' : 'left' }]}
        text2Style={[styles.text2, { textAlign: isRTL ? 'right' : 'left' }]}
        text1NumberOfLines={2}
        text2NumberOfLines={3}
        renderLeadingIcon={() => (
          <View style={styles.iconContainer}>
            <Text style={styles.infoIcon}>i</Text>
          </View>
        )}
      />
    );
  },
};

const styles = StyleSheet.create({
  successToast: {
    marginTop: hp(2.5),
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    height: hp(8),
    width: wp(90),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  errorToast: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginTop: hp(2.5),
    height: hp(8),
    width: wp(90),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  infoToast: {
    marginTop: hp(2.5),
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    height: hp(8),
    width: wp(90),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  contentContainer: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
  },
  iconContainer: {
    width: wp(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  successIcon: {
    fontSize: FONT_SIZES.H2,
    color: COLORS.SUCCESS,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
  },
  errorIcon: {
    fontSize: FONT_SIZES.H3,
    color: COLORS.ERROR,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
  },
  infoIcon: {
    fontSize: FONT_SIZES.H2,
    color: COLORS.PRIMARY,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
  },
  text1: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
  },

  text2: {
    fontSize: FONT_SIZES.EXTRA_SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    marginTop: hp(0.3),
  },
});
