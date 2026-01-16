import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const isTablet = width >= 600 && width < 900;
export const isLaptop = width >= 900;
export const isMobile = width < 600;
