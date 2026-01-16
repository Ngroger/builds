import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";

const createStyles = (colors) => ScaledSheet.create({
   closeBtn: {
      width: "100%",
      height: "100%",
      position: "absolute",
      zIndex: 100,
      backgroundColor: 'rgba(0, 0, 0, 0.5)'
   },
   container: {
      padding: 24,
      backgroundColor: colors.background,
      width: '100%',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      position: 'absolute',
      zIndex: 1000,
      bottom: 0
   }
});

export default createStyles;