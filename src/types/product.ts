import { ImageSourcePropType } from 'react-native';

export type ProductCondition = 'Used' | 'New';

export type CategoryId =
  | 'phones'
  | 'computers'
  | 'home-living'
  | 'fashion'
  | 'vehicles'
  | 'electronics'
  | 'tools'
  | 'furniture'
  | 'others'
  | 'more';

export interface Category {
  id: CategoryId;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: CategoryId;
  condition: ProductCondition;
  location: string;
  image: ImageSourcePropType;
}
