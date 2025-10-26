import {
  widthPercentageToDP,
  heightPercentageToDP,
} from 'react-native-responsive-screen';
import { PixelRatio } from 'react-native';

export const wp = (percentage: number): number => {
  return widthPercentageToDP(percentage);
};

export const hp = (percentage: number): number => {
  return heightPercentageToDP(percentage);
};

export const moderateScale = (size: number, factor: number = 0.5): number => {
  return size + (PixelRatio.getFontScale() - 1) * size * factor;
};
