import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { useScale } from '../constants/layout';
import {
  BellIconSvg,
  NazraLogoMark,
  ProfileAvatarSvg,
  TopHeaderSwoosh,
} from './BrandGraphics';

interface HeaderProps {
  hasUnread: boolean;
  onPressBell: () => void;
  onPressBrand: () => void;
  onPressProfile: () => void;
}

export function Header({
  hasUnread,
  onPressBell,
  onPressBrand,
  onPressProfile,
}: HeaderProps) {
  const { width, s } = useScale();
  const insets = useSafeAreaInsets();

  const headerTopPadding = Math.max(insets.top + s(8), s(55));

  return (
    <View style={styles.wrapper}>
      <View style={styles.swooshContainer} pointerEvents="none">
        <TopHeaderSwoosh width={width} />
      </View>

      <View
        style={[
          styles.row,
          {
            paddingTop: headerTopPadding,
            paddingLeft: s(32),
            paddingRight: s(14),
            paddingBottom: s(13),
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [styles.brandGroup, pressed && styles.pressed]}
          onPress={onPressBrand}
          accessibilityRole="button"
          accessibilityLabel="NAZRA"
        >
          <NazraLogoMark width={s(64)} height={s(58)} />
          <View style={{ marginLeft: s(10), justifyContent: 'center' }}>
            <Text
              style={[
                styles.amharicBrand,
                { fontSize: s(27), lineHeight: s(30), letterSpacing: s(0.4) },
              ]}
            >
              ናዝራ
            </Text>
            <Text
              style={[
                styles.latinBrand,
                { fontSize: s(14.5), letterSpacing: s(1.4), marginTop: -s(1) },
              ]}
            >
              NAZRA
            </Text>
          </View>
        </Pressable>

        <View style={styles.actionsGroup}>
          <Pressable
            onPress={onPressBell}
            style={({ pressed }) => [
              styles.iconBtn,
              { width: s(40), height: s(42) },
              pressed && styles.pressed,
            ]}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <BellIconSvg size={s(36)} />
            {hasUnread && (
              <View
                style={[
                  styles.unreadDot,
                  {
                    top: s(2),
                    right: s(1),
                    width: s(14),
                    height: s(14),
                    borderRadius: s(7),
                  },
                ]}
              />
            )}
          </Pressable>

          <Pressable
            onPress={onPressProfile}
            style={({ pressed }) => [
              { marginLeft: s(11), borderRadius: s(25) },
              pressed && styles.pressed,
            ]}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel="Profile"
          >
            <ProfileAvatarSvg size={s(49)} />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    backgroundColor: COLORS.background,
    position: 'relative',
  },
  swooshContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 1,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amharicBrand: {
    fontFamily: FONTS.ethiopicExtraBold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  latinBrand: {
    fontFamily: FONTS.extraBold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  actionsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    backgroundColor: '#F31E26',
  },
  pressed: {
    opacity: 0.82,
  },
});
