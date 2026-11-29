import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { useScale } from '../constants/layout';
import { Category } from '../types/product';
import { CategoryIllustration } from './BrandGraphics';

interface CategoryCardProps {
  category: Category;
  cardWidth: number;
  selected?: boolean;
  onPress: () => void;
}

export function CategoryCard({
  category,
  cardWidth,
  selected = false,
  onPress,
}: CategoryCardProps) {
  const { s } = useScale();
  const displayLabel =
    category.id === 'home-living' ? 'Home &\nLiving' : category.name;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          width: cardWidth,
          height: s(86),
          borderRadius: s(15),
          paddingTop: s(4),
          paddingBottom: s(4),
          marginBottom: s(7),
        },
        selected && styles.cardSelected,
        pressed && styles.cardPressed,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`Category ${category.name}`}
    >
      <View style={[styles.iconBox, { height: s(45) }]}>
        <CategoryIllustration category={category.id} size={s(45)} />
      </View>
      <View style={styles.labelWrap}>
        <Text
          style={[
            styles.label,
            { fontSize: s(11.5), lineHeight: s(13.5) },
            selected && styles.labelSelected,
          ]}
          numberOfLines={2}
        >
          {displayLabel}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ECF3FD',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    borderWidth: 1.2,
    borderColor: 'transparent',
  },
  cardSelected: {
    backgroundColor: '#DCE9FC',
    borderColor: COLORS.primaryOrange,
  },
  cardPressed: {
    opacity: 0.85,
  },
  iconBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: FONTS.semiBold,
    color: COLORS.primaryText,
    textAlign: 'center',
    includeFontPadding: false,
  },
  labelSelected: {
    fontFamily: FONTS.extraBold,
    color: COLORS.primaryNavy,
  },
});
