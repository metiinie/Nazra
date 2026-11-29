import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { useScale } from '../constants/layout';

interface ProductSectionProps {
  onPressSeeAll: () => void;
}

export function ProductSection({ onPressSeeAll }: ProductSectionProps) {
  const { s } = useScale();

  return (
    <View
      style={{
        paddingLeft: s(17),
        paddingRight: s(16),
        marginTop: s(9),
        marginBottom: s(12),
      }}
    >
      <View style={styles.headerRow}>
        <View style={styles.titleLeft}>
          <View
            style={{
              width: s(6.5),
              height: s(28),
              borderRadius: s(3.25),
              backgroundColor: COLORS.primaryOrange,
            }}
          />
          <Text style={[styles.title, { marginLeft: s(11), fontSize: s(19) }]}>
            Products
          </Text>
        </View>

        <Pressable
          onPress={onPressSeeAll}
          style={({ pressed }) => [styles.seeAllBtn, pressed && { opacity: 0.72 }]}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="See all products"
        >
          <Text style={[styles.seeAllText, { fontSize: s(14) }]}>See all</Text>
          <Ionicons name="arrow-forward" size={s(14)} color="#E57A1E" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontFamily: FONTS.extraBold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontFamily: FONTS.semiBold,
    color: '#E57A1E',
    includeFontPadding: false,
  },
});
