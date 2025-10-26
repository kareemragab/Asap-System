import { useAppStore } from '../store';

export const useRTL = (): boolean => {
  const isRTL = useAppStore(state => state.isRTL);

  return isRTL;
};
