import { moderateScale, ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF'
    },
    title: {
        fontFamily: 'GeologicaMedium',
        color: '#1A1A1A',
        fontSize: '24@ms'
    },
    cartCountTxt: {
        fontFamily: 'GeologicaLight',
        color: '#1A1A1A50',
        fontSize: '14@ms'
    },
    content: {
        paddingHorizontal: 20,
        marginTop: 12,
        flex: 1,
        gap: 12
    },
    selectorContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 4,
        borderWidth: 1.5,
        borderColor: '#B367E5',
        justifyContent: 'center',
        alignItems: 'center'
    },
    checkboxTitle: {
        fontSize: '14@ms',
        color: '#1A1A1A',
        fontFamily: 'GeologicaLight'
    },
    deleteBtn: {
        fontSize: '14@ms',
        color: '#E82B2B',
        fontFamily: 'GeologicaLight'
    },
    addressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        backgroundColor: '#F6F6F6',
        padding: 12,
        paddingHorizontal: 16,
        borderRadius: 8
    },
    address: {
        fontSize: '16@ms',
        color: '#1A1A1A',
        fontFamily: 'GeologicaLight'
    },
    itemCard: {
      flexDirection: 'row',
      borderRadius: 12,
      gap: 12,
      alignItems: 'flex-start',
    },
    checkIcon: {
      width: 20,
      height: 20,
      borderWidth: 1.5,
      borderColor: '#B367E5',
      borderRadius: 4,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 4
    },
    itemImage: {
      width: 80,
      height: 80,
      borderRadius: 8
    },
    itemInfo: {
      flex: 1,
      gap: 4,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8
    },
    price: {
      fontSize: '16@ms',
      fontFamily: 'GeologicaBold',
      color: '#1A1A1A'
    },
    oldPrice: {
      fontSize: '14@ms',
      fontFamily: 'GeologicaLight',
      color: '#A1A1A1',
      textDecorationLine: 'line-through'
    },
    productTitle: {
      fontSize: '14@ms',
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A'
    },
    options: {
      fontSize: '13@ms',
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A'
    },
    bottomRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 6,
      width: '100%',
    },
    favoriteBtn: {
      width: 32,
      height: 32,
      borderRadius: 8,
      backgroundColor: '#F6F6F6',
      justifyContent: 'center',
      alignItems: 'center'
    },
    counterBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#F6F6F6',
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 6,
      gap: 14
    },
    counterBtn: {
      fontSize: '20@ms',
      color: '#1A1A1A'
    },
    counterQty: {
      fontSize: '16@ms',
      fontFamily: 'GeologicaMedium'
    },
    infoContainer: {
      paddingHorizontal: 20,
      paddingTop: 16,
      paddingBottom: 32,
      backgroundColor: '#FFF',
      maxHeight: '45%'
    },
    priceBlock: {
      gap: 6
    },
    priceRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    label: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaLight'
    },
    value: {
      fontSize: '16@ms',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
    },
    totalLabel: {
      fontSize: '18@ms',
      fontWeight: '700',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
    },
    totalValue: {
      fontSize: '18@ms',
      fontWeight: '700',
      color: '#1A1A1A',
      fontFamily: 'GeologicaMedium'
    },
    paymentTitle: {
      fontSize: '16@ms',
      fontFamily: 'GeologicaMedium',
      color: '#1A1A1A',
      marginTop: 12,
    },
    paymentBtn: {
      backgroundColor: '#F6F6F6',
      padding: '16@msr',
      borderRadius: moderateScale(12),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 12
    },
    paymentBtnText: {
      fontSize: '16@ms',
      fontFamily: 'GeologicaLight',
      color: '#1A1A1A'
    },
    buyBtn: {
      backgroundColor: '#B367E5',
      borderRadius: moderateScale(12),
      paddingVertical: 16,
      alignItems: 'center',
      marginTop: 12,
    },
    buyBtnText: {
      color: '#FFF',
      fontSize: '16@ms',
      fontFamily: 'GeologicaMedium'
    }
    
});

export default styles;