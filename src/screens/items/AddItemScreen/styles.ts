import { StyleSheet } from 'react-native';
import { wp, hp } from '../../../utils/responsive';
import { COLORS } from '../../../utils/colors';
import { FONTS, FONT_WEIGHTS } from '../../../utils/fonts';
import { FONT_SIZES } from '../../../utils/fontSizes';
import { SPACING, BORDER_RADIUS } from '../../../utils/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND_NEUTRAL,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: wp(SPACING.HORIZONTAL_PERCENTAGE),
    paddingVertical: hp(SPACING.VERTICAL_PERCENTAGE),
  },
  form: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    paddingHorizontal: wp(5),
    paddingVertical: hp(3),
  },
  inputGroup: {
    marginBottom: hp(2.5),
  },
  label: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(0.8),
  },
  required: {
    color: COLORS.ERROR,
  },
  input: {
    backgroundColor: COLORS.INPUT_BACKGROUND,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
  },
  pickerContainer: {
    backgroundColor: COLORS.INPUT_BACKGROUND,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.MEDIUM,
    overflow: 'hidden',
  },
  inputError: {
    borderColor: COLORS.ERROR,
  },
  errorText: {
    fontSize: FONT_SIZES.TINY,
    fontFamily: FONTS.REGULAR,
    color: COLORS.ERROR,
    marginTop: hp(0.5),
  },
  submitButton: {
    backgroundColor: COLORS.PRIMARY,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingVertical: hp(2),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(1),
  },

  submitButtonText: {
    color: COLORS.TEXT_WHITE,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
  },
  rightAligned: {
    textAlign: 'right',
  },
  leftAligned: {
    textAlign: 'left',
  },
  centerAligned: {
    textAlign: 'center',
  },
});
