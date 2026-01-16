import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   cardsContainer: {
      paddingHorizontal: '20@msr',
      paddingBottom: 100
   },
   row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
   },
   card: {
      width: '49%',
      borderRadius: 12,
      marginBottom: '20@msr'
   },
   image: {
      width: '100%',
      height: '180@vs',
      backgroundColor: '#F0F0F0',
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center'
   },
   sliderWrapper: {
      width: '100%',
      height: '180@vs'
   },
   dot: {
      backgroundColor: '#C991EF50',
      width: 5,
      height: 5,
      borderRadius: 100,
   },

   activeDot: {
      backgroundColor: '#B367E5',
      width: 5,
      height: 5,
      borderRadius: 100
   },
   favouriteBtn: {
      position: 'absolute',
      zIndex: 100,
      top: 12,
      right: 12
   },
   saleContainer: {
      position: 'absolute',
      zIndex: 100,
      left: 0,
      bottom: 0,
      borderBottomLeftRadius: 12,
      borderTopRightRadius: 12,
      backgroundColor: '#F6F6F6',
      padding: 8,
      paddingHorizontal: 12,
      justifyContent: 'center',
      alignItems: 'center'
   },
   saleTxt: {
      color: '#1A1A1A',
      fontFamily: 'GeologicaRegular',
      fontSize: '16@ms'
   },
   topContainer: {
      position: 'absolute',
      zIndex: 100,
      right: 0,
      bottom: 0,
      borderTopLeftRadius: 12,
      borderBottomRightRadius: 12,
      backgroundColor: '#F6F6F6',
      padding: 12,
      justifyContent: 'center',
      alignItems: 'center'
   },
   priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 20,
      gap: 6
   },
   price: {
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium',
      fontSize: '16@ms'
   },
   oldPrice: {
      color: '#D1D1D1',
      fontFamily: 'GeologicaLight',
      fontSize: '14@ms',
      textDecorationLine: 'line-through'
   },
   description: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      width: '100%'
   },
   rateContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
   },
   rate: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4
   },
   rateTxt: {
      fontSize: '14@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   horizontal: {
      height: 20,
      width: 1.5,
      backgroundColor: '#1A1A1A33'
   },
   reviewsTxt: {
      fontSize: '14@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   addCartBtn: {
      width: '100%',
      borderRadius: 8,
      backgroundColor: '#B367E5',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 11,
      marginTop: 6
   },
   addCartTxt: {
      color: '#FFF',
      fontFamily: 'GeologicaLight',
      fontSize: '14@ms'
   }
});

export default styles;