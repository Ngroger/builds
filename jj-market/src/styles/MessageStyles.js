import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   container: {
      width: '100%',
      position: 'absolute',
      zIndex: 100,
      bottom: 0,
      padding: 20
   },
   msgContainer: {
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      width: '100%',
      padding: 14,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      shadowColor: "#000",
      shadowOffset: {
         width: 0,
         height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,

      elevation: 5
   },
   msgTxt: {
      fontSize: '16@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      width: '85%'
   },
   icon: {
      width: 30,
      height: 30,
      borderRadius: 1000,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#33CC38'
   }
});

export default styles;