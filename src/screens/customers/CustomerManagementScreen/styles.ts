import { StyleSheet } from 'react-native';
import { wp, hp } from '../../../utils/responsive';
import { COLORS } from '../../../utils/colors';
import { FONTS, FONT_WEIGHTS } from '../../../utils/fonts';
import { FONT_SIZES } from '../../../utils/fontSizes';
import { BORDER_RADIUS, ELEVATION } from '../../../utils/constants';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BACKGROUND_NEUTRAL },
  addButton: {
    backgroundColor: COLORS.PRIMARY,
    margin: wp(4),
    padding: wp(4),
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
  },
  addButtonText: {
    color: COLORS.TEXT_WHITE,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
  },
  list: { paddingHorizontal: wp(4), paddingBottom: hp(2) },
  customerCard: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    padding: wp(4),
    marginBottom: hp(1.5),
    elevation: ELEVATION.LOW,
  },
  customerInfo: { marginBottom: hp(1.5) },
  customerName: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(1),
  },
  customerDetail: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
    marginBottom: hp(0.5),
  },
  customerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: wp(2),
  },
  row: {
    flexDirection: 'row',
    justifyContent:'flex-end',
  },
  rowReverse: {
    justifyContent:'flex-start',
    flexDirection: 'row-reverse',
  },
  editButton: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    borderRadius: BORDER_RADIUS.SMALL,
    marginRight: wp(2),
  },
  editButtonText: {
    color: COLORS.TEXT_WHITE,
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
  },
  deleteButton: {
    backgroundColor: COLORS.ERROR,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    borderRadius: BORDER_RADIUS.SMALL,
  },
  deleteButtonText: {
    color: COLORS.TEXT_WHITE,
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: hp(10),
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    padding: wp(6),
    width: wp(90),
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: FONT_SIZES.H3,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(2.5),
  },
  inputGroup: { marginBottom: hp(2) },
  label: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(0.8),
  },
  modalInput: {
    backgroundColor: COLORS.BACKGROUND_NEUTRAL,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.MEDIUM,
    padding: wp(3),
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
  },
  inputError: { borderColor: COLORS.ERROR },
  errorText: {
    color: COLORS.ERROR,
    fontSize: FONT_SIZES.TINY,
    fontFamily: FONTS.REGULAR,
    marginTop: hp(0.5),
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(1),
  },
  cancelButton: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND_NEUTRAL,
    paddingVertical: hp(1.5),
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginRight: wp(2),
    alignItems: 'center',
  },
  cancelButtonText: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
  },
  saveButton: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: hp(1.5),
    borderRadius: BORDER_RADIUS.MEDIUM,
    alignItems: 'center',
  },
  saveButtonText: {
    color: COLORS.TEXT_WHITE,
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
  },
  rightAligned: { textAlign: 'right' },
  leftAligned: { textAlign: 'left' },
  centerAligned: { textAlign: 'center' },
});
