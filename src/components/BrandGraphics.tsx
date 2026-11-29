import React from 'react';
import { Image, ImageSourcePropType } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
} from 'react-native-svg';
import { CategoryId } from '../types/product';

const NAZRA_LOGO_SOURCE = require('../../assets/nazra-logo.png');

const CATEGORY_ICON_SOURCES: Record<CategoryId, ImageSourcePropType> = {
  phones: require('../../assets/categories/phones.png'),
  computers: require('../../assets/categories/computers.png'),
  'home-living': require('../../assets/categories/home-living.png'),
  fashion: require('../../assets/categories/fashion.png'),
  vehicles: require('../../assets/categories/vehicles.png'),
  electronics: require('../../assets/categories/electronics.png'),
  tools: require('../../assets/categories/tools.png'),
  furniture: require('../../assets/categories/furniture.png'),
  others: require('../../assets/categories/others.png'),
  more: require('../../assets/categories/more.png'),
};

export function TopHeaderSwoosh({ width }: { width: number }) {
  const height = (width / 473) * 86;
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 473 86"
      preserveAspectRatio="none"
      pointerEvents="none"
    >
      <Defs>
        <LinearGradient id="topOrangeGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#F06A14" />
          <Stop offset="55%" stopColor="#F58220" />
          <Stop offset="100%" stopColor="#FFA244" />
        </LinearGradient>
        <LinearGradient id="topBlueBright" x1="0" y1="0" x2="0.8" y2="1">
          <Stop offset="0%" stopColor="#0D68E2" />
          <Stop offset="100%" stopColor="#125AC2" />
        </LinearGradient>
        <LinearGradient id="topBlueDeep" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#084AA0" />
          <Stop offset="100%" stopColor="#0D58BD" />
        </LinearGradient>
      </Defs>

      {/* Soft right icy wave */}
      <Path
        d="M 288 0 L 422 0 C 366 19, 342 47, 334 80 C 304 56, 288 28, 288 0 Z"
        fill="#ECF4FC"
      />

      {/* Soft pale-blue shadow edge under orange swoosh */}
      <Path
        d="M 111 0 L 122 0 C 168 46, 240 71, 334 81 C 236 74, 162 48, 111 0 Z"
        fill="#DCE8F8"
      />

      {/* Orange outer curved swoosh */}
      <Path
        d="M 116 0 L 208 0 C 222 36, 265 62, 334 80 C 248 69, 174 44, 116 0 Z"
        fill="url(#topOrangeGrad)"
      />

      {/* Bright royal blue middle swoosh */}
      <Path
        d="M 207 0 L 292 0 C 254 24, 270 55, 334 80 C 263 62, 221 36, 207 0 Z"
        fill="url(#topBlueBright)"
      />

      {/* Deep cobalt inner crescent */}
      <Path
        d="M 275 0 L 385 0 C 321 16, 297 47, 334 80 C 268 55, 252 22, 275 0 Z"
        fill="url(#topBlueDeep)"
      />
    </Svg>
  );
}

export function NazraLogoMark({ width = 55, height = 50 }: { width?: number; height?: number }) {
  return (
    <Image
      source={NAZRA_LOGO_SOURCE}
      style={{ width, height }}
      resizeMode="contain"
    />
  );
}

export function BellIconSvg({ size = 34 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Path
        d="M 16 5.2 C 11.2 5.2, 8 8.7, 8 13.8 L 8 19.8 L 5.2 23 C 4.7 23.6, 5.1 24.7, 6 24.7 L 26 24.7 C 26.9 24.7, 27.3 23.6, 26.8 23 L 24 19.8 L 24 13.8 C 24 8.7, 20.8 5.2, 16 5.2 Z"
        fill="#F4F8FE"
        stroke="#092F69"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <Path
        d="M 14 5.2 C 14.2 3.8, 15 3, 16 3 C 17 3, 17.8 3.8, 18 5.2"
        fill="none"
        stroke="#092F69"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <Path
        d="M 13 25 C 13.5 27, 14.6 28, 16 28 C 17.4 28, 18.5 27, 19 25"
        fill="none"
        stroke="#092F69"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ProfileAvatarSvg({ size = 42 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 44 44">
      <Defs>
        <LinearGradient id="avatarBlueGrad" x1="0.2" y1="0" x2="0.8" y2="1">
          <Stop offset="0%" stopColor="#1B76EC" />
          <Stop offset="55%" stopColor="#1154B2" />
          <Stop offset="100%" stopColor="#093170" />
        </LinearGradient>
      </Defs>
      <Circle cx="22" cy="22" r="21.5" fill="url(#avatarBlueGrad)" />
      <Circle cx="22" cy="16" r="6.2" fill="#FFFFFF" />
      <Path
        d="M 11.2 33.4 C 11.7 27.2, 16 24.3, 22 24.3 C 28 24.3, 32.3 27.2, 32.8 33.4 C 32.9 34.4, 32.1 35.1, 31 35.1 L 13 35.1 C 11.9 35.1, 11.1 34.4, 11.2 33.4 Z"
        fill="#FFFFFF"
      />
    </Svg>
  );
}

export function SlidersFilterSvg({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 26 26">
      <Line x1="3" y1="6.5" x2="23" y2="6.5" stroke="#F58220" strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="16.8" cy="6.5" r="2.8" fill="#FFF6EC" stroke="#F58220" strokeWidth="2.3" />
      <Line x1="3" y1="13" x2="23" y2="13" stroke="#F58220" strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="9.2" cy="13" r="2.8" fill="#FFF6EC" stroke="#F58220" strokeWidth="2.3" />
      <Line x1="3" y1="19.5" x2="23" y2="19.5" stroke="#F58220" strokeWidth="2.4" strokeLinecap="round" />
      <Circle cx="16.8" cy="19.5" r="2.8" fill="#FFF6EC" stroke="#F58220" strokeWidth="2.3" />
    </Svg>
  );
}

export function CatalogGridBadgeSvg({ size = 22 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Defs>
        <LinearGradient id="catBadgeGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#FFB344" />
          <Stop offset="100%" stopColor="#F2791A" />
        </LinearGradient>
      </Defs>
      <Rect x="1" y="1" width="9.4" height="9.4" rx="2.6" fill="url(#catBadgeGrad)" />
      <Rect x="13.6" y="1" width="9.4" height="9.4" rx="2.6" fill="url(#catBadgeGrad)" />
      <Rect x="1" y="13.6" width="9.4" height="9.4" rx="2.6" fill="url(#catBadgeGrad)" />
      <Rect x="13.6" y="13.6" width="9.4" height="9.4" rx="2.6" fill="url(#catBadgeGrad)" />
    </Svg>
  );
}

export function FacetedDiamondSvg({ size = 20 }: { size?: number }) {
  const height = size * 0.85;
  return (
    <Svg width={size} height={height} viewBox="0 0 24 20">
      <Polygon points="5,1 19,1 23,7 1,7" fill="#5CC8FF" />
      <Polygon points="8,1 16,1 17.5,7 6.5,7" fill="#9BE0FF" />
      <Polygon points="16,1 19,1 23,7 17.5,7" fill="#36A6F2" />
      <Polygon points="1,7 6.5,7 12,19.2" fill="#2A95EB" />
      <Polygon points="6.5,7 17.5,7 12,19.2" fill="#187DE0" />
      <Polygon points="17.5,7 23,7 12,19.2" fill="#0E5EC0" />
    </Svg>
  );
}

export function LocationPinSvg({ size = 12 }: { size?: number }) {
  return (
    <Svg width={size} height={size * 1.22} viewBox="0 0 16 20">
      <Path
        d="M 8 1 C 4.1 1, 1 4.1, 1 8 C 1 12.9, 8 19, 8 19 C 8 19, 15 12.9, 15 8 C 15 4.1, 11.9 1, 8 1 Z"
        fill="#1565C0"
      />
      <Circle cx="8" cy="7.8" r="2.7" fill="#FFFFFF" />
    </Svg>
  );
}

export function CategoryIllustration({
  category,
  size = 44,
}: {
  category: CategoryId;
  size?: number;
}) {
  return (
    <Image
      source={CATEGORY_ICON_SOURCES[category]}
      style={{ width: size * 1.56, height: size }}
      resizeMode="contain"
    />
  );
}
