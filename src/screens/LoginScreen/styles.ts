import { StyleSheet } from 'react-native';
import { wp, hp } from '../../utils/responsive';
import { COLORS } from '../../utils/colors';
import { FONTS, FONT_WEIGHTS } from '../../utils/fonts';
import { FONT_SIZES } from '../../utils/fontSizes';
import { BORDER_RADIUS } from '../../utils/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND_WHITE,
    justifyContent: 'center',
    paddingHorizontal: wp(2),
  },

  backgroundCircle1: {
    display: 'none',
  },

  backgroundCircle2: {
    display: 'none',
  },
  formContainer: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    paddingHorizontal: wp(5),
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: hp(3),
    marginBottom: hp(4),
  },
  logoCircle: {
    display: 'none',
  },
  logoEmoji: {
    fontSize: 72,
    marginBottom: hp(2),
  },
  title: {
    fontSize: FONT_SIZES.H1 + 4,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
    textAlign: 'center',
    marginBottom: hp(1),
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    marginBottom: hp(1),
  },
  inputGroup: {
    marginBottom: hp(3),
  },
  label: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(1),
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderWidth: 1.5,
    borderColor: '#E1E4E8',
    borderRadius: BORDER_RADIUS.MEDIUM + 2,
    paddingHorizontal: wp(4.5),
    paddingVertical: hp(2),
    fontSize: FONT_SIZES.MEDIUM + 1,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    backgroundColor: '#F8F9FA',
    borderWidth: 1.5,
    borderColor: '#E1E4E8',
    borderRadius: BORDER_RADIUS.MEDIUM + 2,
    paddingHorizontal: wp(4.5),
    paddingVertical: hp(2),
    paddingRight: wp(18),
    fontSize: FONT_SIZES.MEDIUM + 1,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
  },
  eyeButton: {
    position: 'absolute',
    right: wp(3),
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    paddingHorizontal: wp(3),
    backgroundColor: 'transparent',
  },
  eyeIconText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.PRIMARY,
  },
  inputError: {
    borderColor: COLORS.ERROR,
    borderWidth: 2,
  },
  errorText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.ERROR,
    marginTop: hp(0.8),
  },
  loginButton: {
    backgroundColor: COLORS.PRIMARY,
    borderRadius: BORDER_RADIUS.MEDIUM + 2,
    paddingVertical: hp(2.2),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(2),
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  loginButtonText: {
    color: COLORS.TEXT_WHITE,
    fontSize: FONT_SIZES.MEDIUM + 2,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    letterSpacing: 0.5,
  },
  languageSwitcher: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: hp(3),
  },
  languageButton: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginLeft: wp(2),
    borderWidth: 1,
    borderColor: 'transparent',
  },
  languageButtonActive: {
    backgroundColor: COLORS.BACKGROUND_PRIMARY,
    borderColor: COLORS.PRIMARY,
  },

  languageButtonText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
  },
  languageButtonTextActive: {
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.PRIMARY,
  },
  hintContainer: {
    marginTop: hp(4),
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    backgroundColor: '#F0F4FF',
    borderRadius: BORDER_RADIUS.MEDIUM + 2,
    borderWidth: 1,
    borderColor: '#D1DDFF',
  },
  hintText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    marginBottom: hp(0.5),
  },
  hintCredential: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.PRIMARY,
    textAlign: 'center',
    marginTop: hp(0.5),
  },
});
