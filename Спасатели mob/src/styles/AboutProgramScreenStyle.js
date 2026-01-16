import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";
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
        marginTop: Platform.OS === 'android' && '36@msr'
    },
    title: {
        marginTop: 64,
        marginVertical: 12,
        marginLeft: 24,
        fontSize: 20,
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSansMedium'
    },
    version: {
        fontSize: 18,
        color: 'rgba(31, 31, 31, 0.7)',
        fontFamily: 'NotoSansMedium'
    },
    logoContainer: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 12
    },
    logo: {
        width: '50@vs',
        height: '50@vs'
    },
    subtitle: {
        fontFamily: 'NotoSans',
        color: 'rgba(31, 31, 31, 1)',
        fontSize: 18,
        textAlign: 'center'
    },
    text: {
        fontSize: isMobile ? '18@ms' : '16@ms',
        color: 'rgba(31, 31, 31, 0.7)',
        marginVertical: Platform.select({
            ios: '6@msr',
            android: '4@msr'
        })
    }
});

export default styles;