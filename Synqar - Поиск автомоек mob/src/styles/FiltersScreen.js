import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        padding: '16@msr'
    },
    buttonBack: {
        width: 50,
        height: 50,
        borderRadius: 1000,
        backgroundColor: colors.backButton,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 100,
        left: 16
    },
    header: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '18@msr',
        marginTop: 18
    },
    title: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
        textAlign: 'center',
    },
    clearButton: {
        position: 'absolute',
        zIndex: 1,
        right: 16
    },
    clearButtonText: {
        fontSize: 14,
        fontFamily: 'ManporeLight',
        color: colors.thinText
    },
    infoTitle: {
        fontSize: 20,
        fontFamily: 'ManporeSemibold',
        color: colors.text
    },
    field: {
        width: '100%',
        padding: Platform.select({
            ios: '16@msr',
            android: '10@msr'
        }),
        borderWidth: 1,
        borderRadius: 16,
        borderColor: colors.thinText
    },
    input: {
        width: '100%',
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore'
    },
    line: {
        borderWidth: 0.5,
        borderColor: colors.thinText,
        width: '2%',
        borderRadius: 100
    },
    switchContainer: {
        backgroundColor: colors.card,
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        paddingHorizontal: 12,
        marginTop: 16,
        borderRadius: 12
    },
    switchTitle: {
        fontSize: 18,
        color: colors.textThin,
        fontFamily: 'ManporeLight'
    },
    switch: {
        backgroundColor: colors.thinText,
        width: 65,
        borderRadius: 100,
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        padding: 6
    },
    activeSwitch: {
        backgroundColor: '#0F3DF3',
        width: 65,
        borderRadius: 100,
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        padding: 6
    },
    dot: {
        width: 25,
        height: 25,
        backgroundColor: '#fff',
        borderRadius: 100
    },
    selectorContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        flexWrap: 'wrap'
    },
    selector: {
        padding: 10,
        paddingHorizontal: 14,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 12,
        margin: '4@msr'
    },
    selectorText: {
        fontSize: 16,
        color: colors.thinText,
        fontFamily: 'Manpore',
    },
    button: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        borderRadius: 100,
        backgroundColor: '#0F3DF3',
        marginTop: 32
    },
    buttonText: {
        fontSize: 20,
        fontFamily: 'ManporeSemibold',
        color: '#FFF'
    }
});

export default createStyles;