import { moderateScale, ScaledSheet, verticalScale } from "react-native-size-matters";

const styles = ScaledSheet.create({
   sliderWrapper: {
      height: verticalScale(160),
      width: '100%',
      paddingHorizontal: '20@msr'
   },
   slide: {
      width: '100%',
      height: verticalScale(140),
      borderRadius: moderateScale(16),
   },
   dot: {
      backgroundColor: '#C991EF50',
      width: 5,
      height: 5,
      borderRadius: 100,
   },

   activeDot: {
      backgroundColor: '#B367E5',
      width: 25,
      height: 5,
      borderRadius: 4,
      marginHorizontal: 3
   }
});

export default styles;