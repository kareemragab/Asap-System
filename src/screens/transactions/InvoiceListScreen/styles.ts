import { StyleSheet } from 'react-native';
import { wp, hp } from '../../../utils/responsive';
import { COLORS } from '../../../utils/colors';
import { FONTS, FONT_WEIGHTS } from '../../../utils/fonts';
import { FONT_SIZES } from '../../../utils/fontSizes';
import { BORDER_RADIUS } from '../../../utils/constants';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BACKGROUND_NEUTRAL },
  summaryCard: {
    backgroundColor: COLORS.SUCCESS,
    margin: wp(4),
    padding: wp(5),
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_WHITE,
    opacity: 0.9,
    marginBottom: hp(1),
  },
  summaryValue: {
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_WHITE,
    marginBottom: hp(0.5),
  },
  summaryCount: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_WHITE,
    opacity: 0.9,
  },
  list: { paddingHorizontal: wp(4), paddingBottom: hp(2) },
  invoiceCard: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    padding: wp(4),
    marginBottom: hp(1.5),
  },
  invoiceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(1.5),
    paddingBottom: hp(1.5),
    borderBottomWidth: 1,
  },
  invoiceNumber: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(0.5),
  },
  invoiceDate: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
  },
  invoiceTotal: { alignItems: 'flex-end' },
  totalLabel: {
    fontSize: FONT_SIZES.TINY,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: hp(0.5),
  },
  totalAmount: {
    fontSize: FONT_SIZES.H3,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.SUCCESS,
  },
  invoiceBody: { marginTop: hp(0.5) },
  customerInfo: { marginBottom: hp(1.5) },
  customerLabel: {
    fontSize: FONT_SIZES.TINY,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: hp(0.5),
  },
  customerName: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  amountBreakdown: {
    backgroundColor: COLORS.BACKGROUND_NEUTRAL,
    padding: wp(3),
    borderRadius: BORDER_RADIUS.SMALL,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(0.5),
  },
  breakdownLabel: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
  },
  breakdownValue: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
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
