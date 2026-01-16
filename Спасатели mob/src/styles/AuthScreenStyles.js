import { ScaledSheet } from "react-native-size-matters";
import { isMobile, isTablet } from "../helpers/responsive";
import { Platform } from "react-native";

const styles = ScaledSheet.create({
    navbar: {
        width: '100%',
        height: '100@vs',
        position: 'absolute',
        zIndex: 10,
        top: 0
    },
    goBack: {
        height: 35,
        width: 35,
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: 1000,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 10000,
        top: 30,
        left: 30
    },
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    closeKeyboardBtn: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        zIndex: 100
    },
    container: {
        paddingHorizontal: '24@msr',
        width: '100%',
    },
    title: {
        fontSize: '20@ms',
        fontFamily: 'NotoSansBold',
        color: '1F1F1F'
    },
    description: {
        fontSize: '16@ms',
        color: '#1F1F1F',
        fontFamily: 'NotoSansLight',
        marginBottom: '24@msr'
    },
    field: {
        width: '100%',
        borderBottomColor: 'rgba(31, 31, 31, 0.3)',
        borderBottomWidth: 1,
        paddingVertical: Platform.select({
            ios: '14@msr',
            android: '8@msr'
        })
    },
    fieldTitle: {
        fontSize: '14@ms',
        color: 'rgba(31, 31, 31, 0.7)',
        fontFamily: 'NotoSans'
    },
    fieldContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    input: {
        fontSize: '16@ms',
        color: 'rgba(31, 31, 31)',
        fontFamily: 'NotoSans',
        width: '85%'
    },
    button: {
        width: '100%',
        padding: isMobile ? '16@msr' : '14@msr',
        borderRadius: 1000,
        backgroundColor: 'rgba(225, 55, 55, 1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        fontSize: '18@ms',
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'NotoSans',
    },
    footer: {
        width: '100%',
        height: '100@vs',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 10,
        bottom: 0
    },
    error: {
        fontSize: '18@ms',
        color: '#E13737',
        fontFamily: 'NotoSansLight',
        textAlign: 'center',
        marginBottom: 6
    }
});

export default styles;