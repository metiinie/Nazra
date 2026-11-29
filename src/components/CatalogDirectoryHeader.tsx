import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { useScale } from '../constants/layout';
import { CATEGORIES } from '../data/categories';
import { CategoryId, ProductCondition } from '../types/product';
import { CatalogGridBadgeSvg, CategoryIllustration } from './BrandGraphics';

export type ConditionFilter = 'All' | ProductCondition;

interface CatalogDirectoryHeaderProps {
  selectedCategory: CategoryId | null;
  conditionFilter: ConditionFilter;
  categoryCounts: Record<CategoryId, number>;
  totalFilteredCount: number;
  totalCatalogCount: number;
  onSelectCategory: (category: CategoryId | null) => void;
  onSelectCondition: (condition: ConditionFilter) => void;
  onPressAdd: () => void;
}

export function CatalogDirectoryHeader({
  selectedCategory,
  conditionFilter,
  categoryCounts,
  totalFilteredCount,
  totalCatalogCount,
  onSelectCategory,
  onSelectCondition,
  onPressAdd,
}: CatalogDirectoryHeaderProps) {
  const { width, s } = useScale();

  const sideLeft = s(16);
  const sideRight = s(12);
  const colGap = s(6);
  const cardWidth = (width - sideLeft - sideRight - colGap * 4) / 5;

  const activeCategoryName = selectedCategory
    ? CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? 'Catalog'
    : 'All Categories';

  return (
    <View
      style={{
        paddingLeft: sideLeft,
        paddingRight: sideRight,
        marginTop: s(15),
      }}
    >
      <View style={[styles.headerRow, { marginBottom: s(10), paddingRight: s(3) }]}>
        <View style={styles.titleLeft}>
          <CatalogGridBadgeSvg size={s(24)} />
          <Text style={[styles.title, { marginLeft: s(10), fontSize: s(22.5) }]}>
            Directory
          </Text>
          <View
            style={[
              styles.countBadge,
              {
                marginLeft: s(8),
                paddingHorizontal: s(9),
                paddingVertical: s(3),
                borderRadius: s(10),
              },
            ]}
          >
            <Text style={[styles.countBadgeText, { fontSize: s(12) }]}>
              {totalCatalogCount} items
            </Text>
          </View>
        </View>

        <Pressable
          onPress={onPressAdd}
          style={({ pressed }) => [
            styles.postMiniBtn,
            {
              paddingHorizontal: s(11),
              paddingVertical: s(5),
              borderRadius: s(14),
            },
            pressed && { opacity: 0.8 },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Post new listing"
        >
          <Text style={[styles.postMiniText, { fontSize: s(12.8) }]}>+ Post</Text>
        </Pressable>
      </View>

      {/* 5x2 Directory Grid with live counts; 'more' acts as All Categories */}
      <View style={styles.grid}>
        {CATEGORIES.map((cat) => {
          const isAllTile = cat.id === 'more';
          const selected = isAllTile ? selectedCategory === null : selectedCategory === cat.id;
          const count = isAllTile ? totalCatalogCount : categoryCounts[cat.id] ?? 0;
          const label = isAllTile
            ? 'All Items'
            : cat.id === 'home-living'
              ? 'Home &\nLiving'
              : cat.name;

          return (
            <Pressable
              key={cat.id}
              onPress={() => onSelectCategory(isAllTile ? null : cat.id)}
              style={({ pressed }) => [
                styles.card,
                {
                  width: cardWidth,
                  height: s(92),
                  borderRadius: s(15),
                  paddingTop: s(5),
                  paddingBottom: s(4),
                  marginBottom: s(7),
                },
                selected && styles.cardSelected,
                pressed && { opacity: 0.85 },
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`${label}, ${count} items`}
            >
              <View
                style={[
                  styles.tileBadge,
                  {
                    top: s(4),
                    right: s(5),
                    paddingHorizontal: s(5),
                    paddingVertical: s(1),
                    borderRadius: s(7),
                  },
                  selected && styles.tileBadgeSelected,
                ]}
              >
                <Text
                  style={[
                    styles.tileBadgeText,
                    { fontSize: s(9.5) },
                    selected && styles.tileBadgeTextSelected,
                  ]}
                >
                  {count}
                </Text>
              </View>

              <View style={[styles.iconBox, { height: s(44), marginTop: s(2) }]}>
                <CategoryIllustration category={cat.id} size={s(42)} />
              </View>

              <View style={styles.labelWrap}>
                <Text
                  style={[
                    styles.label,
                    { fontSize: s(11.4), lineHeight: s(13) },
                    selected && styles.labelSelected,
                  ]}
                  numberOfLines={2}
                >
                  {label}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* Condition Filter Row + Active Result Summary */}
      <View style={[styles.filterBar, { marginTop: s(6), marginBottom: s(11), paddingRight: s(3) }]}>
        <View style={styles.resultTitleRow}>
          <View
            style={{
              width: s(6),
              height: s(22),
              borderRadius: s(3),
              backgroundColor: COLORS.primaryOrange,
            }}
          />
          <Text style={[styles.resultTitle, { marginLeft: s(9), fontSize: s(17.5) }]}>
            {activeCategoryName} ({totalFilteredCount})
          </Text>
        </View>

        <View style={styles.condGroup}>
          {(['All', 'New', 'Used'] as ConditionFilter[]).map((cond) => {
            const active = conditionFilter === cond;
            return (
              <Pressable
                key={cond}
                onPress={() => onSelectCondition(cond)}
                style={[
                  styles.condChip,
                  {
                    paddingHorizontal: s(11),
                    paddingVertical: s(5),
                    borderRadius: s(12),
                    marginLeft: s(6),
                  },
                  active && styles.condChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.condChipText,
                    { fontSize: s(12.2) },
                    active && styles.condChipTextActive,
                  ]}
                >
                  {cond}
                </Text>
              </Pressable>
            );
          })}
        </View>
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
    fontFamily: FONTS.bold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  countBadge: {
    backgroundColor: '#ECF3FD',
  },
  countBadgeText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.primaryNavy,
    includeFontPadding: false,
  },
  postMiniBtn: {
    backgroundColor: '#FFF3E4',
    borderWidth: 1,
    borderColor: '#F5B87E',
  },
  postMiniText: {
    fontFamily: FONTS.bold,
    color: '#E57A1E',
    includeFontPadding: false,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#ECF3FD',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    borderWidth: 1.2,
    borderColor: 'transparent',
    position: 'relative',
  },
  cardSelected: {
    backgroundColor: '#DCE9FC',
    borderColor: COLORS.primaryOrange,
  },
  tileBadge: {
    position: 'absolute',
    backgroundColor: COLORS.white,
    zIndex: 2,
  },
  tileBadgeSelected: {
    backgroundColor: COLORS.primaryOrange,
  },
  tileBadgeText: {
    fontFamily: FONTS.bold,
    color: COLORS.primaryNavy,
    includeFontPadding: false,
  },
  tileBadgeTextSelected: {
    color: COLORS.white,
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
    fontFamily: FONTS.medium,
    color: COLORS.primaryText,
    textAlign: 'center',
    includeFontPadding: false,
  },
  labelSelected: {
    fontFamily: FONTS.bold,
    color: COLORS.primaryNavy,
  },
  filterBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  resultTitle: {
    fontFamily: FONTS.bold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  condGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  condChip: {
    backgroundColor: '#ECF3FD',
  },
  condChipActive: {
    backgroundColor: COLORS.primaryNavy,
  },
  condChipText: {
    fontFamily: FONTS.medium,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  condChipTextActive: {
    color: COLORS.white,
    fontFamily: FONTS.semiBold,
  },
});
