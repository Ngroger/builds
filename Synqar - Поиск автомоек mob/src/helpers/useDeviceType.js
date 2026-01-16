import { useWindowDimensions } from 'react-native';

export default function useDeviceType() {
   const { width, height } = useWindowDimensions();

   const isMobile = width <= 480;
   const isTablet = width > 480 && width <= 1024;
   const isLaptop = width > 1024;

   return {
      isMobile,
      isTablet,
      isLaptop,
      width,
      height
   };
}
