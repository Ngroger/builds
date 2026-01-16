import { moderateScale, ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
   background: {
      width: '100%',
      height: '100%',
      backgroundColor: '#FFF'
   },
   swiperWrapper: {
      height: 405,
      width: '100%'
   },
   goBack: {
      position: 'absolute',
      zIndex: 100,
      top: 36,
      left: 20
   },
   favouriteBtn: {
      position: 'absolute',
      zIndex: 100,
      top: 36,
      right: 20
   },
   image: {
      width: '100%',
      height: 390,
      backgroundColor: '#F0F0F0',
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
      justifyContent: 'center',
      alignItems: 'center'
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
      borderRadius: 100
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
   priceContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6
   },
   price: {
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium',
      fontSize: '24@ms'
   },
   oldPrice: {
      color: '#D1D1D1',
      fontFamily: 'GeologicaLight',
      fontSize: '18@ms',
      textDecorationLine: 'line-through'
   },
   productHeader: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   content: {
      paddingHorizontal: 20,
      gap: 0,
      marginBottom: 36
   },
   status: {
      fontFamily: 'GeologicaLight',
      fontSize: '14@ms'
   },
   title: {
      fontSize: '18@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium',
      width: '100%'
   },
   category: {
      fontSize: '14@ms',
      color: '#1A1A1A80',
      fontFamily: 'GeologicaLight'
   },
   sizeContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginTop: 12
   },
   size: {
      borderRadius: moderateScale(8),
      backgroundColor: '#F6F6F6',
      paddingVertical: 9,
      paddingHorizontal: 16
   },
   activeSize: {
      borderRadius: moderateScale(8),
      backgroundColor: '#ECDAFA',
      paddingVertical: 9,
      paddingHorizontal: 16
   },
   sizeTxt: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   activeSizeTxt: {
      fontSize: '16@ms',
      color: '#B367E5',
      fontFamily: 'GeologicaLight'
   },
   underlineBtnTxt: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
      textDecorationLine: 'underline'
   },
   info: {
      width: '100%',
      alignItems: 'center',
      gap: 8,
      flexDirection: 'row',
      marginTop: 12
   },
   infoContainer: {
      flex: 1,
      backgroundColor: '#F6F6F6',
      padding: 12,
      borderRadiues: moderateScale(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
   },
   infoHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8
   },
   infoTitle: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
   },
   infoSubtitle: {
      color: '#1A1A1A80',
      fontSize: '14@ms',
      fontFamily: 'GeologicaRegular'
   },
   buttonsContainer: {
      width: '100%',
      flexDirection: 'row',
      gap: 8,
      marginTop: 16,
   },
   btn: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: moderateScale(8),
      backgroundColor: '#F6F6F6',
      padding: '14@ms'
   },
   btnTxt: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
   },
   additional: {
      gap: 8,
      marginTop: 12
   },
   additionTitle: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight',
   },
   additionalInfo: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GenologicaLight',
   },
   additionalContainer: {
      width: '100%',
      borderRadiues: moderateScale(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#F6F6F6',
      paddingVertical: 14,
      paddingHorizontal: 16
   }
})

export default styles;