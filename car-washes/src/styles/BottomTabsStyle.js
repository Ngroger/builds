import { ScaledSheet } from "react-native-size-matters";

const createStyles = (colors) => ScaledSheet.create({
   container: {
      width: '100%',
      padding: 16,
      paddingHorizontal: 20,
      borderTopRightRadius: 36,
      borderTopLeftRadius: 36,
      backgroundColor: colors.background,
      borderRightWidth: 0.5,
      borderLeftWidth: 0.5,
      borderTopWidth: 0.5,
      borderColor: colors.thinText,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'absolute',
      zIndex: 1000,
      bottom: 0,
   },
   icon: {
      backgroundColor: '#0F3DF3',
      height: 64,
      width: 64,
      borderRadius: 100,
      flexShrink: 1,
      justifyContent: 'center',
      alignItems: 'center'
   }
});

export default createStyles;