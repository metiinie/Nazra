import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { FONTS } from '../constants/fonts';
import { useScale } from '../constants/layout';
import { formatETB } from '../data/products';
import { Product } from '../types/product';
import { FacetedDiamondSvg, LocationPinSvg } from './BrandGraphics';

interface ProductCardProps {
  product: Product;
  selected?: boolean;
  onPress: () => void;
}

export function ProductCard({ product, selected = false, onPress }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const { width, s } = useScale();

  const cardWidth = (width - s(17) - s(15) - s(14)) / 2;
  const imageWidth = cardWidth - s(5) - 2.4;
  const imageHeight = imageWidth * (176 / 208);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          width: cardWidth,
          borderRadius: s(14),
          marginBottom: s(10),
        },
        selected && styles.cardSelected,
        pressed && styles.cardPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${formatETB(product.price)}`}
    >
      <View
        style={{
          paddingTop: s(2.5),
          paddingHorizontal: s(2.5),
        }}
      >
        {!imageError ? (
          <Image
            source={product.image}
            style={[
              styles.image,
              {
                width: imageWidth,
                height: imageHeight,
                borderTopLeftRadius: s(11.5),
                borderTopRightRadius: s(11.5),
              },
            ]}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <View
            style={[
              styles.imageFallback,
              {
                width: imageWidth,
                height: imageHeight,
                borderTopLeftRadius: s(11.5),
                borderTopRightRadius: s(11.5),
              },
            ]}
          >
            <Ionicons name="image-outline" size={s(34)} color={COLORS.secondaryBlue} />
          </View>
        )}
      </View>

      <View
        style={{
          paddingHorizontal: s(9.5),
          paddingTop: s(9),
          paddingBottom: s(10),
        }}
      >
        <Text
          style={[
            styles.price,
            { fontSize: s(15), lineHeight: s(20) },
          ]}
          numberOfLines={1}
        >
          {formatETB(product.price)}
        </Text>

        <Text
          style={[
            styles.name,
            {
              marginTop: s(2),
              paddingRight: s(10),
              fontSize: s(13.5),
              lineHeight: s(18),
              minHeight: s(36),
            },
          ]}
          numberOfLines={2}
        >
          {product.name}
        </Text>

        <View style={[styles.locationRow, { marginTop: s(5) }]}>
          <LocationPinSvg size={s(12)} />
          <Text
            style={[
              styles.locationText,
              { marginLeft: s(3.5), fontSize: s(11.5) },
            ]}
            numberOfLines={1}
          >
            {product.location}
          </Text>
        </View>

        <View style={[styles.bottomRow, { marginTop: s(7) }]}>
          <View
            style={[
              styles.conditionBadge,
              {
                paddingHorizontal: s(11),
                paddingVertical: s(3),
                borderRadius: s(11),
              },
            ]}
          >
            <Text style={[styles.conditionText, { fontSize: s(11.5) }]}>
              {product.condition}
            </Text>
          </View>
          <FacetedDiamondSvg size={s(21)} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1.2,
    borderColor: '#EE8B35',
    shadowColor: '#092F69',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
    overflow: 'hidden',
  },
  cardSelected: {
    borderColor: COLORS.primaryOrange,
    borderWidth: 1.8,
  },
  cardPressed: {
    opacity: 0.92,
  },
  image: {
    backgroundColor: '#F1F5F9',
  },
  imageFallback: {
    backgroundColor: COLORS.categoryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  price: {
    fontFamily: FONTS.bold,
    fontStyle: 'italic',
    color: '#EF7D1A',
    includeFontPadding: false,
  },
  name: {
    fontFamily: FONTS.semiBold,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    flex: 1,
    fontFamily: FONTS.regular,
    color: '#6B7280',
    includeFontPadding: false,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  conditionBadge: {
    backgroundColor: '#E5EFFC',
  },
  conditionText: {
    fontFamily: FONTS.medium,
    color: COLORS.primaryText,
    includeFontPadding: false,
  },
});
