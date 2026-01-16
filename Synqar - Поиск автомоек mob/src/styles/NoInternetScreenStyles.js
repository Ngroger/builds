import { ScaledSheet, moderateScale } from "react-native-size-matters";

const createStyles = (colors) => ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: colors.background,
      justifyContent: 'center',
      alignItems: 'center',
      padding: moderateScale(16)
   },
   icon: {
      width: '150@vs',
      height: '150@vs'
   },
   title: {
      fontFamily: 'ManporeSemibold',
      fontSize: '18@s',
      color: '#FFF',
      textAlign: 'center',
      marginTop: 18
   },
   subtitle: {
      fontFamily: 'ManporeLight',
      fontSize: '14@s',
      color: '#FFF',
      textAlign: 'center',
      marginTop: 6
   },
});

export default createStyles;
