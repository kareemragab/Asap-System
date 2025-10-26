import { StyleSheet } from 'react-native';
import { wp, hp } from '../../utils/responsive';
import { COLORS } from '../../utils/colors';
import { FONTS, FONT_WEIGHTS } from '../../utils/fonts';
import { FONT_SIZES } from '../../utils/fontSizes';
import { SPACING, BORDER_RADIUS } from '../../utils/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND_NEUTRAL,
  },
  scrollContent: {
    paddingHorizontal: wp(SPACING.HORIZONTAL_PERCENTAGE),
    paddingVertical: hp(SPACING.VERTICAL_PERCENTAGE),
  },
  section: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: hp(2),
  },
  sectionTitle: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_SECONDARY,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: hp(1),
    paddingHorizontal: wp(4),
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(1.8),
    paddingHorizontal: wp(4),
    borderBottomWidth: 1,
  },
  settingItemRTL: {
    flexDirection: 'row-reverse',
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingIcon: {
    width: wp(8),
    alignItems: 'center',
    marginStart: wp(3),
  },
  settingIconText: {
    fontSize: FONT_SIZES.LARGE,
  },
  settingLabel: {
    flex: 1,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
  },
  languageValue: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    marginHorizontal: wp(2),
  },
  chevron: {
    fontSize: FONT_SIZES.MEDIUM,
    color: COLORS.TEXT_TERTIARY,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY_DARK,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    padding: wp(5),
    width: wp(85),
    maxHeight: hp(70),
  },
  modalTitle: {
    fontSize: FONT_SIZES.H3,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(2),
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: hp(2),
  },
  inputLabel: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.MEDIUM,
    fontWeight: FONT_WEIGHTS.MEDIUM,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: hp(0.8),
  },
  input: {
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
    backgroundColor: COLORS.BACKGROUND_WHITE,
  },
  inputError: {
    borderColor: COLORS.ERROR,
  },
  errorText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.ERROR,
    marginTop: hp(0.5),
  },
  buttonContainer: {
    marginTop: hp(1),
  },
  button: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: hp(1.8),
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
    marginBottom: hp(1.5),
  },
  buttonText: {
    color: COLORS.TEXT_WHITE,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
  },
  cancelButton: {
    backgroundColor: COLORS.BACKGROUND_NEUTRAL,
    paddingVertical: hp(1.8),
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.MEDIUM,
    fontWeight: FONT_WEIGHTS.MEDIUM,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: hp(1),
  },
  languageOptionSelected: {
    backgroundColor: COLORS.BACKGROUND_PRIMARY,
  },
  languageFlag: {
    fontSize: FONT_SIZES.H3,
    marginRight: wp(3),
  },
  languageName: {
    flex: 1,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
  },
  languageNameSelected: {
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.PRIMARY,
  },
  checkmark: {
    fontSize: FONT_SIZES.LARGE,
    color: COLORS.PRIMARY,
  },
  rightAligned: { textAlign: 'right' },
  leftAligned: { textAlign: 'left' },
  centerAligned: { textAlign: 'center' },
});
