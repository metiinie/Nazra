import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { useScale } from '../constants/layout';
import { CATEGORIES } from '../data/categories';
import { CategoryId } from '../types/product';
import { CatalogGridBadgeSvg } from './BrandGraphics';
import { CategoryCard } from './CategoryCard';

interface CatalogSectionProps {
  selectedCategory: CategoryId | null;
  onSelectCategory: (category: CategoryId) => void;
  onPressSeeAll: () => void;
}

export function CatalogSection({
  selectedCategory,
  onSelectCategory,
  onPressSeeAll,
}: CatalogSectionProps) {
  const { width, s } = useScale();

  const sideLeft = s(16);
  const sideRight = s(12);
  const colGap = s(6);
  const cardWidth = (width - sideLeft - sideRight - colGap * 4) / 5;

  return (
    <View
      style={{
        paddingLeft: sideLeft,
        paddingRight: sideRight,
        marginTop: s(15),
      }}
    >
      <View style={[styles.headerRow, { marginBottom: s(9), paddingRight: s(3) }]}>
        <View style={styles.titleLeft}>
          <CatalogGridBadgeSvg size={s(24)} />
          <Text style={[styles.title, { marginLeft: s(10), fontSize: s(19) }]}>
            Catalog
          </Text>
        </View>

        <Pressable
          onPress={onPressSeeAll}
          style={({ pressed }) => [styles.seeAllBtn, pressed && { opacity: 0.72 }]}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="See all catalog"
        >
          <Text style={[styles.seeAllText, { fontSize: s(14) }]}>See all</Text>
          <Ionicons name="arrow-forward" size={s(14)} color="#E57A1E" />
        </Pressable>
      </View>

      <View style={styles.grid}>
        {CATEGORIES.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            cardWidth={cardWidth}
            selected={selectedCategory === cat.id}
            onPress={() => onSelectCategory(cat.id)}
          />
        ))}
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
