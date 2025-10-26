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
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: wp(SPACING.HORIZONTAL_PERCENTAGE),
    paddingVertical: hp(SPACING.VERTICAL_PERCENTAGE),
  },
  welcomeSection: {
    marginBottom: hp(2),
    paddingTop: hp(1),
  },
  welcomeText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'left',
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(3),
  },
  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingVertical: hp(2),
    paddingHorizontal: wp(2),
    marginHorizontal: wp(1),
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: FONT_SIZES.H1,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.PRIMARY,
    marginBottom: hp(0.5),
  },
  summaryLabel: {
    fontSize: FONT_SIZES.TINY,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
  },
  section: {
    marginBottom: hp(3),
  },
  sectionTitle: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(1.5),
    textAlign: 'left',
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: wp(-1),
  },
  menuButton: {
    width: '47%',
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(4),
    marginHorizontal: wp(1),
    marginBottom: hp(2),
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: FONT_SIZES.H2,
    marginBottom: hp(1),
  },
  menuButtonText: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
    textAlign: 'center',
  },
  fullWidthButton: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidthButtonIcon: {
    fontSize: FONT_SIZES.H3,
    marginRight: wp(3),
  },
  fullWidthButtonText: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  rightAligned: { textAlign: 'right' },
  leftAligned: { textAlign: 'left' },
  centerAligned: { textAlign: 'center' },
});
