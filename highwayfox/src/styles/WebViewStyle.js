import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   container: {
      flex: 1
   },
   closeModal: {
      backgroundColor: '#FFF',
      width: 50,
      height: 50,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      zIndex: 100,
      left: 24,
      top: 24,
      borderRadius: 100,
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,

      elevation: 5,
   }
});

export default styles;