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
      marginTop: 24,
      gap: 12,
      paddingHorizontal: 20
   },
   tabsContainer: {
      borderRadius: 8,
      backgroundColor: '#F6F6F6',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   tab: {
      padding: 16,
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
      borderRadius: 8
   },
   tabTxt: {
      fontSize: '16@s',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   noCards: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
   },
   noCardsTitle: {
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      fontSize: '24@s',
      textAlign: 'center'
   },
   noCardsSubtitle: {
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A',
      fontSize: '18@s',
      textAlign: 'center'
   },
   addBtn: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#B367E5',
      padding: 16,
      marginTop: 24,
      borderRadius: 8
   },
   addBtnTxt: {
      fontSize: '18@s',
      color: '#FFF',
      fontFamily: 'GeologicaLight'
   },
   btnContainer: {
      width: '100%',
      position: 'absolute',
      zIndex: 100,
      bottom: 0
   }
});

export default styles;