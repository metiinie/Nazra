import { useCallback } from 'react';
import { useWindowDimensions } from 'react-native';

export const REF_WIDTH = 473;
export const BOTTOM_NAV_CLEARANCE = 108;

export function useScale() {
  const { width, height } = useWindowDimensions();
  const s = useCallback((refPx: number) => (width / REF_WIDTH) * refPx, [width]);
  return { width, height, s };
}
