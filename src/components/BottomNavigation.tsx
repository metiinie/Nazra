import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { useScale } from '../constants/layout';

export type NavTab = 'home' | 'catalog';

interface BottomNavigationProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onPressPlus: () => void;
}

function HomeNavIcon({ active, size }: { active: boolean; size: number }) {
  return (
    <Svg width={size} height={size * 0.92} viewBox="0 0 32 30">
      <Defs>
        <LinearGradient id="homeActiveBlue" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#1B75EC" />
          <Stop offset="100%" stopColor="#093B88" />
        </LinearGradient>
      </Defs>
      <Path
        d="M 16 2.5 L 2.5 14 L 6.6 14 L 6.6 27 C 6.6 27.7, 7.1 28.2, 7.8 28.2 L 13.4 28.2 L 13.4 19.6 L 18.6 19.6 L 18.6 28.2 L 24.2 28.2 C 24.9 28.2, 25.4 27.7, 25.4 27 L 25.4 14 L 29.5 14 Z"
        fill={active ? 'url(#homeActiveBlue)' : 'none'}
        stroke="#092F69"
        strokeWidth={active ? '1.3' : '2.2'}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function GridNavIcon({ active, size }: { active: boolean; size: number }) {
  const fill = active ? '#0F52B6' : 'none';
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      <Rect x="2.5" y="2.5" width="9.4" height="9.4" rx="2" fill={fill} stroke="#092F69" strokeWidth="2.2" />
      <Rect x="16.1" y="2.5" width="9.4" height="9.4" rx="2" fill={fill} stroke="#092F69" strokeWidth="2.2" />
      <Rect x="2.5" y="16.1" width="9.4" height="9.4" rx="2" fill={fill} stroke="#092F69" strokeWidth="2.2" />
      <Rect x="16.1" y="16.1" width="9.4" height="9.4" rx="2" fill={fill} stroke="#092F69" strokeWidth="2.2" />
    </Svg>
  );
}

export function BottomNavigation({
  activeTab,
  onSelectTab,
  onPressPlus,
}: BottomNavigationProps) {
  const { width, s } = useScale();
  const insets = useSafeAreaInsets();

  const isHome = activeTab === 'home';
  const isCatalog = activeTab === 'catalog';

  const bottomCushion = Math.max(s(39), insets.bottom + s(10));
  const extraInsetRef = Math.max(0, (bottomCushion - s(33)) / (width / 473));
  const viewBoxH = 141 + extraInsetRef;
  const totalHeight = Math.ceil(s(viewBoxH));

  return (
    <View style={[styles.wrapper, { height: totalHeight }]} pointerEvents="box-none">
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: Math.ceil(s(58)),
          backgroundColor: COLORS.white,
        }}
      />
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg
          width={width}
          height={totalHeight}
          viewBox={`0 0 473 ${viewBoxH}`}
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient id="leftWingBlue" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#156EE6" />
              <Stop offset="100%" stopColor="#082E6E" />
            </LinearGradient>
            <LinearGradient id="rightWingBlue" x1="0" y1="0" x2="0.35" y2="1">
              <Stop offset="0%" stopColor="#0945A4" />
              <Stop offset="55%" stopColor="#05327E" />
              <Stop offset="100%" stopColor="#041F52" />
            </LinearGradient>
            <LinearGradient id="wingOrange" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0%" stopColor="#F58220" />
              <Stop offset="100%" stopColor="#FFA33E" />
            </LinearGradient>
          </Defs>

          <Path d="M 0 27.5 L 88 32 L 50 50 L 0 44 Z" fill="url(#wingOrange)" />
          <Path
            d="M 0 30 C 28 30, 50 36, 66 46 L 0 96 Z"
            fill="url(#leftWingBlue)"
          />

          <Path
            d="M 392 34 C 420 26.5, 450 26.5, 473 29 L 473 64 L 402 52 Z"
            fill="url(#wingOrange)"
          />
          <Path
            d="M 410 36 C 436 39, 456 44, 473 54 L 473 96 L 408 75 Z"
            fill="url(#rightWingBlue)"
          />

          <Path
            d="M 152 34 L 182 34 C 197 34, 204 2, 238 2 C 272 2, 279 34, 294 34 L 324 34 L 324 85 L 152 85 Z"
            fill="#ECF4FD"
          />

          <Circle cx="238" cy="52" r="36" fill="#D5E5FA" opacity={0.76} />

          <Path
            d={`M 0 85 C 12 50, 44 34, 86 34 L 164 34 C 188 34, 198 52, 210 68 C 222 84, 254 84, 266 68 C 278 52, 288 34, 312 34 L 390 34 C 432 34, 461 50, 473 85 L 473 ${viewBoxH} L 0 ${viewBoxH} Z`}
            fill="#FFFFFF"
          />
        </Svg>
      </View>

      <View style={[styles.fabSlot, { top: s(14) }]} pointerEvents="box-none">
        <Pressable
          onPress={onPressPlus}
          style={({ pressed }) => [
            styles.fabButton,
            {
              width: s(60),
              height: s(60),
              borderRadius: s(30),
            },
            pressed && styles.fabPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Add listing"
        >
          <Svg width={s(60)} height={s(60)} viewBox="0 0 60 60">
            <Defs>
              <LinearGradient id="fabOrangeGrad" x1="0.2" y1="0" x2="0.8" y2="1">
                <Stop offset="0%" stopColor="#FFB234" />
                <Stop offset="55%" stopColor="#F58220" />
                <Stop offset="100%" stopColor="#EA6E12" />
              </LinearGradient>
            </Defs>
            <Circle cx="30" cy="30" r="29" fill="url(#fabOrangeGrad)" />
            <Line x1="30" y1="20.2" x2="30" y2="39.8" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="20.2" y1="30" x2="39.8" y2="30" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          </Svg>
        </Pressable>
      </View>

      <View
        style={[
          styles.tabsRow,
          {
            paddingTop: s(37),
            paddingBottom: bottomCushion - s(4),
            paddingHorizontal: s(14),
          },
        ]}
        pointerEvents="box-none"
      >
        <Pressable
          onPress={() => onSelectTab('home')}
          style={({ pressed }) => [styles.tabBtn, pressed && { opacity: 0.78 }]}
          accessibilityRole="tab"
          accessibilityState={{ selected: isHome }}
          accessibilityLabel="Home መነሻ"
        >
          <HomeNavIcon active={isHome} size={s(34)} />
          <Text style={[styles.tabLabel, { marginTop: s(3), fontSize: s(17.5) }]}>
            መነሻ
          </Text>
          <View
            style={[
              styles.activeBar,
              {
                marginTop: s(5.5),
                width: s(106),
                height: s(4),
                borderRadius: s(2),
              },
              !isHome && styles.inactiveBar,
            ]}
          />
        </Pressable>

        <View style={{ width: s(100) }} pointerEvents="none" />

        <Pressable
          onPress={() => onSelectTab('catalog')}
          style={({ pressed }) => [styles.tabBtn, pressed && { opacity: 0.78 }]}
          accessibilityRole="tab"
          accessibilityState={{ selected: isCatalog }}
          accessibilityLabel="Catalog ማውጫ"
        >
          <GridNavIcon active={isCatalog} size={s(31)} />
          <Text style={[styles.tabLabel, { marginTop: s(3.5), fontSize: s(17.5) }]}>
            ማውጫ
          </Text>
          <View
            style={[
              styles.activeBar,
              {
                marginTop: s(5.5),
                width: s(106),
                height: s(4),
                borderRadius: s(2),
              },
              !isCatalog && styles.inactiveBar,
            ]}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 30,
  },
  fabSlot: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 35,
  },
  fabButton: {
    shadowColor: '#D9650D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.32,
    shadowRadius: 7,
    elevation: 6,
  },
  fabPressed: {
    transform: [{ scale: 0.95 }],
  },
  tabsRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontFamily: FONTS.ethiopicBold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  activeBar: {
    backgroundColor: COLORS.primaryOrange,
  },
  inactiveBar: {
    backgroundColor: 'transparent',
  },
});
