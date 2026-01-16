import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";
import { isMobile } from "../helpers/responsive";

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
    },
    container: {
        width: '100%',
        paddingHorizontal: 24,
    },
    navbar: {
        width: '100%',
        justifyContent: 'space-between',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'android' && '36@msr'
    },
    goBack: {
        height: 26,
        width: 26,
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: 1000,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
    },
    title: {
        fontSize: 20,
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans',
        marginLeft: 6
    },
    footer: {
        width: '100%',
        height: 145,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 10,
        bottom: 0
    },
    text: {
        fontSize: 16,
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans',
        textAlign: 'center',
        marginVertical: 32
    },
    partnersContainer: {
    },
    partnerContainer: {
        flexDirection: 'row',
        display: 'flex',
        marginBottom: 16
    },
    partner: {
        borderRadius: 12,
        backgroundColor: '#FFF',
        width: '50@vs',
        height: '50@vs',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    partnerTitle: {
        fontSize: '20@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans',
    },
    partnerSubtitle: {
        fontSize: Platform.select({
            ios: '14@ms',
            android: isMobile ? '16@ms' : '12@ms',
        }),
        fontFamily: 'NotoSansLight',
        opacity: 0.5
    }
});

export default styles;