import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF'
   },
   content: {
      flex: 1,
      gap: 12,
      paddingHorizontal: 0,
      marginTop: 24
   },
   title: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@ms'
   },
   count: {
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A',
      fontSize: '14@ms'
   },
   tabs: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      paddingBottom: 12
   },
   tab: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
   },
   tabTxt: {
      fontSize: '18@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   noItems: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
   },
   noItemsTitle: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@ms',
      textAlign: 'center'
   },
   noItemsSubtitle: {
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A',
      fontSize: '18@ms',
      textAlign: 'center'
   }
});

export default styles;