import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { useScale } from '../constants/layout';
import { SlidersFilterSvg } from './BrandGraphics';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onPressFilter: () => void;
  filterActive?: boolean;
}

function OrangeSearchIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="10.5" cy="10.5" r="6.8" fill="none" stroke="#F58220" strokeWidth="2.3" />
      <Line
        x1="15.8"
        y1="15.8"
        x2="20.6"
        y2="20.6"
        stroke="#F58220"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function SearchBar({
  value,
  onChangeText,
  onPressFilter,
  filterActive = false,
}: SearchBarProps) {
  const { s } = useScale();

  return (
    <View
      style={[
        styles.container,
        {
          paddingLeft: s(17),
          paddingRight: s(14),
        },
      ]}
    >
      <View
        style={[
          styles.searchPill,
          {
            height: s(54),
            borderRadius: s(27),
            paddingHorizontal: s(16),
          },
        ]}
      >
        <OrangeSearchIcon size={s(25)} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Search products..."
          placeholderTextColor="#5C708B"
          style={[
            styles.input,
            {
              marginLeft: s(10),
              fontSize: s(17),
            },
          ]}
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabel="Search products"
        />
        {value.length > 0 && (
          <Pressable
            onPress={() => onChangeText('')}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
          >
            <Ionicons name="close-circle" size={s(20)} color={COLORS.secondaryText} />
          </Pressable>
        )}
      </View>

      <Pressable
        onPress={onPressFilter}
        style={({ pressed }) => [
          styles.filterBtn,
          {
            width: s(53),
            height: s(53),
            borderRadius: s(26.5),
            marginLeft: s(11),
          },
          filterActive && styles.filterBtnActive,
          pressed && styles.pressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Filter products"
      >
        <SlidersFilterSvg size={s(28)} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchPill: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E1E9F4',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#092F69',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09,
    shadowRadius: 8,
    elevation: 3,
  },
  input: {
    flex: 1,
    fontFamily: FONTS.regular,
    color: COLORS.primaryText,
    paddingVertical: 0,
  },
  filterBtn: {
    backgroundColor: '#FFF5E8',
    borderWidth: 1.5,
    borderColor: '#F6EFE8',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#092F69',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09,
    shadowRadius: 8,
    elevation: 3,
  },
  filterBtnActive: {
    borderColor: COLORS.primaryOrange,
    backgroundColor: '#FFEAD2',
  },
  pressed: {
    opacity: 0.84,
  },
});
