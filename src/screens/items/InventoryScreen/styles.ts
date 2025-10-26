import { StyleSheet } from 'react-native';
import { wp, hp } from '../../../utils/responsive';
import { COLORS } from '../../../utils/colors';
import { FONTS, FONT_WEIGHTS } from '../../../utils/fonts';
import { FONT_SIZES } from '../../../utils/fontSizes';
import { BORDER_RADIUS } from '../../../utils/constants';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BACKGROUND_NEUTRAL },
  header: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2.5),
  },
  headerTitle: {
    fontSize: FONT_SIZES.H3,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_WHITE,
    marginBottom: hp(1.5),
  },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { flex: 1, marginHorizontal: wp(1) },
  statLabel: {
    fontSize: FONT_SIZES.TINY,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_WHITE,
    opacity: 0.9,
    marginBottom: hp(0.3),
  },
  statValue: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_WHITE,
  },
  list: { paddingHorizontal: wp(4), paddingVertical: hp(2) },
  itemCard: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    padding: wp(4),
    marginBottom: hp(1.5),
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(1),
  },
  itemName: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  stockBadge: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.5),
    borderRadius: BORDER_RADIUS.SMALL,
  },
  stockBadgeText: {
    fontSize: FONT_SIZES.TINY,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_WHITE,
  },
  itemDetails: { flexDirection: 'row', justifyContent: 'space-between' },
  itemDetail: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
  },
  itemValue: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.SUCCESS,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: hp(10),
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
  },
  rightAligned: { textAlign: 'right' },
  leftAligned: { textAlign: 'left' },
  centerAligned: { textAlign: 'center' },
});
