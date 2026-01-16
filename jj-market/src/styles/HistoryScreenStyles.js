import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF'
   },
   title: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@s'
   },
   content: {
      flex: 1,
      gap: 12,
      marginTop: 24,
      paddingHorizontal: 20
   },
   noItems: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
   },
   noItemsTitle: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@s',
      textAlign: 'center'
   },
   noItemsSubtitle: {
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A',
      fontSize: '18@s',
      textAlign: 'center'
   },
   btn: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#B367E5',
      padding: 16,
      marginTop: 24,
      borderRadius: 8
   },
   btnTxt: {
      fontSize: '18@s',
      color: '#FFF',
      fontFamily: 'GeologicaLight'
   }
});

export default styles;