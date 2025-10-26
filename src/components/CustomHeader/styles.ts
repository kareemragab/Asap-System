import { StyleSheet } from 'react-native';
import { wp, hp } from '../../utils/responsive';
import { COLORS } from '../../utils/colors';
import { FONTS, FONT_WEIGHTS } from '../../utils/fonts';
import { FONT_SIZES } from '../../utils/fontSizes';

export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: COLORS.PRIMARY,
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
  },
  containerRTL: {
    flexDirection: 'row-reverse',
  },
  leftSection: {
    width: wp(12),
    alignItems: 'flex-start',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(2),
  },
  rightSection: {
    width: wp(12),
    alignItems: 'flex-end',
  },
  backButton: {
    width: wp(10),
    height: wp(10),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(5),
  },
  backButtonIcon: {
    fontSize: FONT_SIZES.H2,
    color: COLORS.TEXT_WHITE,
    fontWeight: FONT_WEIGHTS.BOLD,
  },
  title: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_WHITE,
    textAlign: 'center',
  },
});
