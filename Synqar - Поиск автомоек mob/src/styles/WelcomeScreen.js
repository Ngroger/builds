import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";

const createStyles = (colors) => ScaledSheet.create({
    backgroundImage: {
        width: '100%',
        height: '100%'
    },
    container: {
        width: '100%',
        paddingHorizontal: 16,
        position: 'absolute',
        zIndex: 100,
        bottom: 0
    },
    title: {
        fontSize: 20,
        fontFamily: 'ManporeSemibold',
        color: 'rgba(255, 255, 255, 1)',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore',
        textAlign: 'center',
        marginTop: 12
    },
    buttonReg: {
        borderRadius: 1000,
        padding: Platform.select({
            ios: '20@msr',
            android: '16@msr'
        }),
        backgroundColor: colors.button,
        marginTop: 32,
    },
    buttonRegText: {
        textAlign: 'center',
        fontSize: 16,
        fontFamily: 'ManporeSemibold',
        color: colors.text
    },
    buttonSkip: {
        borderRadius: 1000,
        padding: Platform.select({
            ios: '20@msr',
            android: '16@msr'
        }),
        marginTop: 16,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: colors.border
    },
    buttonSkipText: {
        textAlign: 'center',
        fontSize: 16,
        fontFamily: 'ManporeSemibold',
        color: 'rgba(255, 255, 255, 1)'
    },
});

export default createStyles;