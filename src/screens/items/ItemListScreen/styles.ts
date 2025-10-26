import { StyleSheet } from 'react-native';
import { wp, hp } from '../../../utils/responsive';
import { COLORS } from '../../../utils/colors';
import { FONTS, FONT_WEIGHTS } from '../../../utils/fonts';
import { FONT_SIZES } from '../../../utils/fontSizes';
import { SPACING, BORDER_RADIUS, ELEVATION } from '../../../utils/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND_NEUTRAL,
  },
  list: {
    paddingHorizontal: wp(SPACING.HORIZONTAL_PERCENTAGE),
    paddingVertical: hp(SPACING.VERTICAL_PERCENTAGE),
  },
  itemCard: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.MEDIUM,
    padding: wp(4),
    marginBottom: hp(1.5),
  },
  itemHeader: {
    marginBottom: hp(1),
  },
  itemName: {
    fontSize: FONT_SIZES.LARGE,
    fontFamily: FONTS.SEMI_BOLD,
    fontWeight: FONT_WEIGHTS.SEMI_BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(0.5),
  },
  itemCategory: {
    fontSize: FONT_SIZES.SMALL,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_SECONDARY,
  },
  itemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(1.5),
  },
  itemPrice: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.MEDIUM,
    fontWeight: FONT_WEIGHTS.MEDIUM,
    color: COLORS.SUCCESS,
  },
  itemQuantity: {
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    color: COLORS.TEXT_PRIMARY,
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: wp(2),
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
    backgroundColor: COLORS.OVERLAY_DARK,
  },
  modalContent: {
    backgroundColor: COLORS.BACKGROUND_WHITE,
    borderRadius: BORDER_RADIUS.LARGE,
    padding: wp(6),
    width: wp(90),
    maxWidth: 400,
    elevation: ELEVATION.HIGH,
  },
  modalTitle: {
    fontSize: FONT_SIZES.H2,
    fontFamily: FONTS.BOLD,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: hp(2.5),
  },
  modalInput: {
    backgroundColor: COLORS.INPUT_BACKGROUND,
    borderWidth: 1,
    borderColor: COLORS.BORDER_DEFAULT,
    borderRadius: BORDER_RADIUS.MEDIUM,
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    fontSize: FONT_SIZES.MEDIUM,
    fontFamily: FONTS.REGULAR,
    marginBottom: hp(1.5),
  },
  pickerContainer: {
    backgroundColor: COLORS.INPUT_BACKGROUND,
    borderWidth: 1,
    borderColor: COLORS.BORDER_DEFAULT,
    borderRadius: BORDER_RADIUS.MEDIUM,
    marginBottom: hp(1.5),
    overflow: 'hidden',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(1.5),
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
