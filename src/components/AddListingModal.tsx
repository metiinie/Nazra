import React, { useMemo, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { useScale } from '../constants/layout';
import { CATEGORIES } from '../data/categories';
import { INITIAL_PRODUCTS, formatETB } from '../data/products';
import { CategoryId, Product, ProductCondition } from '../types/product';

interface AddListingModalProps {
  visible: boolean;
  initialCategory?: CategoryId | null;
  onClose: () => void;
  onCreateProduct: (product: Product) => void;
}

const SELECTABLE_CATEGORIES = CATEGORIES.filter((cat) => cat.id !== 'more');

const QUICK_LOCATIONS = [
  'Addis Ababa, Bole',
  'Addis Ababa, Kazanchis',
  'Addis Ababa, Sarbet',
  'Addis Ababa, CMC',
  'Addis Ababa, Piassa',
];

export function AddListingModal({
  visible,
  initialCategory,
  onClose,
  onCreateProduct,
}: AddListingModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      statusBarTranslucent
      onRequestClose={onClose}
    >
      {visible ? (
        <AddListingSheetContent
          initialCategory={initialCategory}
          onClose={onClose}
          onCreateProduct={onCreateProduct}
        />
      ) : null}
    </Modal>
  );
}

function AddListingSheetContent({
  initialCategory,
  onClose,
  onCreateProduct,
}: Omit<AddListingModalProps, 'visible'>) {
  const insets = useSafeAreaInsets();
  const { s } = useScale();

  const defaultCat: CategoryId =
    initialCategory && initialCategory !== 'more' ? initialCategory : 'phones';

  const [title, setTitle] = useState('');
  const [priceText, setPriceText] = useState('');
  const [category, setCategory] = useState<CategoryId>(defaultCat);
  const [condition, setCondition] = useState<ProductCondition>('New');
  const [location, setLocation] = useState('Addis Ababa, Bole');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const categoryPhotos = useMemo(() => {
    const matching = INITIAL_PRODUCTS.filter((p) => p.category === category).map((p) => p.image);
    return matching.length > 0 ? matching : [INITIAL_PRODUCTS[0].image];
  }, [category]);

  const activeImage: ImageSourcePropType =
    categoryPhotos[selectedImageIdx] ?? categoryPhotos[0];

  const numericPrice = Number(priceText.replace(/[^0-9.]/g, ''));

  const handleSelectCategory = (nextCat: CategoryId) => {
    setCategory(nextCat);
    setSelectedImageIdx(0);
  };

  const handlePublish = () => {
    const cleanTitle = title.trim();
    const cleanLocation = location.trim() || 'Addis Ababa, Bole';

    if (cleanTitle.length < 3) {
      setErrorMsg('Please enter a product title (at least 3 characters).');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setErrorMsg('Please enter a valid price in ETB.');
      return;
    }

    const created: Product = {
      id: `listing-${Date.now()}`,
      name: cleanTitle,
      price: Math.round(numericPrice),
      category,
      condition,
      location: cleanLocation,
      image: activeImage,
    };

    onCreateProduct(created);
    onClose();
  };

  return (
    <View style={styles.backdrop}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.sheetWrap}
      >
        <View
          style={[
            styles.sheet,
            {
              borderTopLeftRadius: s(26),
              borderTopRightRadius: s(26),
              paddingBottom: Math.max(insets.bottom + s(14), s(24)),
            },
          ]}
        >
          <View style={[styles.handleBar, { width: s(44), height: s(4.5), marginTop: s(10) }]} />

          <View
            style={[
              styles.modalHeader,
              {
                paddingHorizontal: s(20),
                paddingTop: s(12),
                paddingBottom: s(12),
              },
            ]}
          >
            <View style={styles.headerTitleGroup}>
              <View style={[styles.accentPill, { width: s(6), height: s(24), borderRadius: s(3) }]} />
              <Text style={[styles.modalTitle, { marginLeft: s(10), fontSize: s(21) }]}>
                Post a Listing
              </Text>
            </View>

            <Pressable
              onPress={onClose}
              style={({ pressed }) => [
                styles.closeBtn,
                { width: s(34), height: s(34), borderRadius: s(17) },
                pressed && { opacity: 0.7 },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Close add listing"
            >
              <Ionicons name="close" size={s(20)} color={COLORS.primaryText} />
            </Pressable>
          </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingHorizontal: s(20), paddingBottom: s(10) }}
            >
              {/* Photo Preview + Selector */}
              <Text style={[styles.fieldLabel, { fontSize: s(13.5), marginBottom: s(8) }]}>
                Listing Photo
              </Text>
              <View style={styles.photoRow}>
                <Image
                  source={activeImage}
                  style={[
                    styles.previewImage,
                    {
                      width: s(112),
                      height: s(95),
                      borderRadius: s(12),
                    },
                  ]}
                  resizeMode="cover"
                />
                <View style={styles.thumbsWrap}>
                  <Text style={[styles.photoHint, { fontSize: s(12.2), marginBottom: s(7) }]}>
                    Choose a sample photo for this category
                  </Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {categoryPhotos.map((imgSrc, idx) => {
                      const isPicked = idx === selectedImageIdx;
                      return (
                        <Pressable
                          key={`${category}-thumb-${idx}`}
                          onPress={() => setSelectedImageIdx(idx)}
                          style={[
                            styles.thumbBtn,
                            {
                              width: s(54),
                              height: s(46),
                              borderRadius: s(9),
                              marginRight: s(8),
                            },
                            isPicked && styles.thumbBtnActive,
                          ]}
                        >
                          <Image
                            source={imgSrc}
                            style={styles.thumbImg}
                            resizeMode="cover"
                          />
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>
              </View>

              {/* Title */}
              <Text style={[styles.fieldLabel, { fontSize: s(13.5), marginTop: s(14), marginBottom: s(6) }]}>
                Product Title
              </Text>
              <TextInput
                value={title}
                onChangeText={(text) => {
                  setTitle(text);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="e.g. Apple MacBook Air M2 256 GB"
                placeholderTextColor="#7B8EA8"
                style={[
                  styles.input,
                  {
                    height: s(46),
                    borderRadius: s(13),
                    paddingHorizontal: s(14),
                    fontSize: s(15),
                  },
                ]}
              />

              {/* Price + Condition */}
              <View style={[styles.splitRow, { marginTop: s(13), gap: s(12) }]}>
                <View style={styles.priceCol}>
                  <Text style={[styles.fieldLabel, { fontSize: s(13.5), marginBottom: s(6) }]}>
                    Price (ETB)
                  </Text>
                  <TextInput
                    value={priceText}
                    onChangeText={(text) => {
                      setPriceText(text);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="e.g. 45000"
                    placeholderTextColor="#7B8EA8"
                    keyboardType="numeric"
                    style={[
                      styles.input,
                      {
                        height: s(46),
                        borderRadius: s(13),
                        paddingHorizontal: s(14),
                        fontSize: s(15),
                      },
                    ]}
                  />
                </View>

                <View style={styles.condCol}>
                  <Text style={[styles.fieldLabel, { fontSize: s(13.5), marginBottom: s(6) }]}>
                    Condition
                  </Text>
                  <View style={[styles.condToggle, { height: s(46), borderRadius: s(13), padding: s(4) }]}>
                    {(['New', 'Used'] as ProductCondition[]).map((opt) => {
                      const active = condition === opt;
                      return (
                        <Pressable
                          key={opt}
                          onPress={() => setCondition(opt)}
                          style={[
                            styles.condBtn,
                            { borderRadius: s(10) },
                            active && styles.condBtnActive,
                          ]}
                        >
                          <Text
                            style={[
                              styles.condBtnText,
                              { fontSize: s(13.8) },
                              active && styles.condBtnTextActive,
                            ]}
                          >
                            {opt}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              </View>

              {numericPrice > 0 && (
                <Text style={[styles.formattedPriceHint, { fontSize: s(12.5), marginTop: s(5) }]}>
                  Displayed price: {formatETB(numericPrice)}
                </Text>
              )}

              {/* Category */}
              <Text style={[styles.fieldLabel, { fontSize: s(13.5), marginTop: s(13), marginBottom: s(7) }]}>
                Category
              </Text>
              <View style={styles.chipsWrap}>
                {SELECTABLE_CATEGORIES.map((cat) => {
                  const active = cat.id === category;
                  return (
                    <Pressable
                      key={cat.id}
                      onPress={() => handleSelectCategory(cat.id)}
                      style={[
                        styles.chip,
                        {
                          paddingHorizontal: s(12),
                          paddingVertical: s(7),
                          borderRadius: s(14),
                          marginRight: s(7),
                          marginBottom: s(7),
                        },
                        active && styles.chipActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          { fontSize: s(12.8) },
                          active && styles.chipTextActive,
                        ]}
                      >
                        {cat.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* Location */}
              <Text style={[styles.fieldLabel, { fontSize: s(13.5), marginTop: s(8), marginBottom: s(6) }]}>
                Location
              </Text>
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="Addis Ababa, Bole"
                placeholderTextColor="#7B8EA8"
                style={[
                  styles.input,
                  {
                    height: s(44),
                    borderRadius: s(13),
                    paddingHorizontal: s(14),
                    fontSize: s(14.5),
                  },
                ]}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ marginTop: s(8) }}
              >
                {QUICK_LOCATIONS.map((loc) => {
                  const shortName = loc.replace('Addis Ababa, ', '');
                  const active = location === loc;
                  return (
                    <Pressable
                      key={loc}
                      onPress={() => setLocation(loc)}
                      style={[
                        styles.locChip,
                        {
                          paddingHorizontal: s(11),
                          paddingVertical: s(5.5),
                          borderRadius: s(12),
                          marginRight: s(7),
                        },
                        active && styles.locChipActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.locChipText,
                          { fontSize: s(12.2) },
                          active && styles.locChipTextActive,
                        ]}
                      >
                        {shortName}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              {errorMsg && (
                <Text style={[styles.errorText, { fontSize: s(12.8), marginTop: s(10) }]}>
                  {errorMsg}
                </Text>
              )}

              <Pressable
                onPress={handlePublish}
                style={({ pressed }) => [
                  styles.publishBtn,
                  {
                    marginTop: s(16),
                    height: s(50),
                    borderRadius: s(25),
                  },
                  pressed && { opacity: 0.9 },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Publish listing"
              >
                <Ionicons name="add-circle-outline" size={s(20)} color={COLORS.white} />
                <Text style={[styles.publishText, { fontSize: s(16), marginLeft: s(8) }]}>
                  Publish Listing
                </Text>
              </Pressable>
            </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(9, 47, 105, 0.36)',
    justifyContent: 'flex-end',
  },
  sheetWrap: {
    width: '100%',
    maxHeight: '90%',
  },
  sheet: {
    backgroundColor: COLORS.white,
    shadowColor: '#092F69',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 14,
  },
  handleBar: {
    alignSelf: 'center',
    borderRadius: 3,
    backgroundColor: '#D6E2F2',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#EEF3FA',
  },
  headerTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accentPill: {
    backgroundColor: COLORS.primaryOrange,
  },
  modalTitle: {
    fontFamily: FONTS.bold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  closeBtn: {
    backgroundColor: '#ECF3FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldLabel: {
    fontFamily: FONTS.semiBold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  photoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  previewImage: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1.5,
    borderColor: '#EE8B35',
  },
  thumbsWrap: {
    flex: 1,
    marginLeft: 12,
  },
  photoHint: {
    fontFamily: FONTS.regular,
    color: COLORS.secondaryText,
  },
  thumbBtn: {
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#DCE6F5',
  },
  thumbBtnActive: {
    borderColor: COLORS.primaryOrange,
    borderWidth: 2.2,
  },
  thumbImg: {
    width: '100%',
    height: '100%',
  },
  input: {
    backgroundColor: '#F7FAFF',
    borderWidth: 1,
    borderColor: '#D8E4F3',
    fontFamily: FONTS.medium,
    color: COLORS.primaryText,
  },
  splitRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  priceCol: {
    flex: 1.15,
  },
  condCol: {
    flex: 1,
  },
  condToggle: {
    flexDirection: 'row',
    backgroundColor: '#ECF3FD',
    borderWidth: 1,
    borderColor: '#D8E4F3',
  },
  condBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  condBtnActive: {
    backgroundColor: COLORS.primaryOrange,
  },
  condBtnText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  condBtnTextActive: {
    color: COLORS.white,
  },
  formattedPriceHint: {
    fontFamily: FONTS.medium,
    color: '#EF7D1A',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: '#ECF3FD',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  chipActive: {
    backgroundColor: COLORS.primaryNavy,
    borderColor: COLORS.primaryNavy,
  },
  chipText: {
    fontFamily: FONTS.medium,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  chipTextActive: {
    color: COLORS.white,
    fontFamily: FONTS.semiBold,
  },
  locChip: {
    backgroundColor: '#F2F6FC',
    borderWidth: 1,
    borderColor: '#DCE6F5',
  },
  locChipActive: {
    backgroundColor: '#FFF3E4',
    borderColor: COLORS.primaryOrange,
  },
  locChipText: {
    fontFamily: FONTS.medium,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  locChipTextActive: {
    color: '#E57A1E',
    fontFamily: FONTS.semiBold,
  },
  errorText: {
    fontFamily: FONTS.medium,
    color: '#D92D20',
  },
  publishBtn: {
    backgroundColor: COLORS.primaryOrange,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#D9650D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  publishText: {
    fontFamily: FONTS.bold,
    color: COLORS.white,
    includeFontPadding: false,
  },
});
