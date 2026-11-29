import React, { useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AddListingModal } from '../components/AddListingModal';
import { BottomNavigation, NavTab } from '../components/BottomNavigation';
import {
  CatalogDirectoryHeader,
  ConditionFilter,
} from '../components/CatalogDirectoryHeader';
import { CatalogSection } from '../components/CatalogSection';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { ProductSection } from '../components/ProductSection';
import { SearchBar } from '../components/SearchBar';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { BOTTOM_NAV_CLEARANCE, useScale } from '../constants/layout';
import { CATEGORIES } from '../data/categories';
import { INITIAL_PRODUCTS } from '../data/products';
import { CategoryId, Product } from '../types/product';

const CATEGORY_NAME_BY_ID: Record<CategoryId, string> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat.name.toLowerCase();
    return acc;
  },
  {} as Record<CategoryId, string>
);

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { s } = useScale();
  const listRef = useRef<FlatList<Product>>(null);

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [conditionFilter, setConditionFilter] = useState<ConditionFilter>('All');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [sortAscending, setSortAscending] = useState(false);

  const handleResetHome = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setConditionFilter('All');
    setSelectedProductId(null);
    setSortAscending(false);
    setActiveTab('home');
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const handleSelectCategory = (category: CategoryId) => {
    if (category === 'more') {
      setSelectedCategory(null);
      setActiveTab('catalog');
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
      return;
    }
    setSelectedCategory((prev) => (prev === category ? null : category));
  };

  const handleCreateProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    setSearchQuery('');
    setConditionFilter('All');
    setSelectedCategory(null);
    setSelectedProductId(newProduct.id);
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<CategoryId, number>;
    for (const cat of CATEGORIES) {
      counts[cat.id] = 0;
    }
    for (const item of products) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = products.filter((item) => {
      if (q) {
        const inName = item.name.toLowerCase().includes(q);
        const inLoc = item.location.toLowerCase().includes(q);
        const inCategory = CATEGORY_NAME_BY_ID[item.category].includes(q);
        if (!inName && !inLoc && !inCategory) return false;
      }
      if (selectedCategory) {
        if (item.category !== selectedCategory) return false;
      }
      if (activeTab === 'catalog' && conditionFilter !== 'All') {
        if (item.condition !== conditionFilter) return false;
      }
      return true;
    });

    if (sortAscending) {
      list = [...list].sort((a, b) => a.price - b.price);
    }
    return list;
  }, [products, searchQuery, selectedCategory, activeTab, conditionFilter, sortAscending]);

  const listHeader = (
    <View>
      <Header
        hasUnread={hasUnread}
        onPressBell={() => setHasUnread((prev) => !prev)}
        onPressBrand={handleResetHome}
        onPressProfile={handleResetHome}
      />
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        onPressFilter={() => setSortAscending((prev) => !prev)}
        filterActive={sortAscending}
      />
      {activeTab === 'catalog' ? (
        <CatalogDirectoryHeader
          selectedCategory={selectedCategory}
          conditionFilter={conditionFilter}
          categoryCounts={categoryCounts}
          totalFilteredCount={visibleProducts.length}
          totalCatalogCount={products.length}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onSelectCondition={setConditionFilter}
          onPressAdd={() => setIsAddModalOpen(true)}
        />
      ) : (
        <>
          <CatalogSection
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            onPressSeeAll={() => {
              setSelectedCategory(null);
              setActiveTab('catalog');
              listRef.current?.scrollToOffset({ offset: 0, animated: true });
            }}
          />
          <ProductSection onPressSeeAll={handleResetHome} />
        </>
      )}
    </View>
  );

  const renderItem = ({ item }: { item: Product }) => (
    <ProductCard
      product={item}
      selected={selectedProductId === item.id}
      onPress={() =>
        setSelectedProductId((prev) => (prev === item.id ? null : item.id))
      }
    />
  );

  return (
    <View style={styles.screen}>
      <FlatList
        ref={listRef}
        data={visibleProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={renderItem}
        ListHeaderComponent={listHeader}
        columnWrapperStyle={[
          styles.columnWrapper,
          { paddingLeft: s(17), paddingRight: s(15) },
        ]}
        contentContainerStyle={{
          paddingBottom: BOTTOM_NAV_CLEARANCE + insets.bottom,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No matching products found</Text>
            <Pressable
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory(null);
                setConditionFilter('All');
              }}
              style={styles.resetBtn}
            >
              <Text style={styles.resetBtnText}>Show All Products</Text>
            </Pressable>
          </View>
        }
      />

      <BottomNavigation
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'home') {
            handleResetHome();
          } else {
            listRef.current?.scrollToOffset({ offset: 0, animated: true });
          }
        }}
        onPressPlus={() => setIsAddModalOpen(true)}
      />

      <AddListingModal
        visible={isAddModalOpen}
        initialCategory={selectedCategory}
        onClose={() => setIsAddModalOpen(false)}
        onCreateProduct={handleCreateProduct}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: 15,
    color: COLORS.primaryText,
  },
  resetBtn: {
    marginTop: 12,
    backgroundColor: COLORS.primaryOrange,
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 18,
  },
  resetBtnText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
    fontSize: 13,
  },
});
