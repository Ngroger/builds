import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: colors.text,
        fontFamily: 'ManporeLight',
        textAlign: 'center',
    },
    header: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: Platform.OS === 'android' && '32@msr'
    },
    goBack: {
        width: 50,
        height: 50,
        borderRadius: 100,
        backgroundColor: colors.backButton,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 100,
        left: 10
    },
    bonusContainer: {
        width: '100%',
        borderWidth: 0.5,
        borderColor: colors.thinText,
        borderRadius: 12,
        padding: 16
    },
    bonuses: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        display: 'flex'
    },
    bonusCount: {
        fontSize: '14@s',
        fontFamily: 'ManporeSemibold',
        color: '#0F3DF3'
    },
    referalTitle: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'Manpore'
    },
    referalContainer: {
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'row',
        padding: 12,
        borderRadius: 12,
        backgroundColor: colors.card,
        marginTop: 6
    },
    referal: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'Manpore'
    },
    copyButton: {
        width: 30,
        height: 30,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#101010'
    },
    bonus: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: colors.thinText,
        padding: 12,
        borderRadius: 12,
        marginTop: 12
    },
    bonusStatus: {
        fontSize: 16,
        color: colors.text,
        fontFamily: 'Manpore'
    },
    date: {
        fontSize: 16,
        color: colors.thinText,
        fontFamily: 'Manpore'
    }
});

export default createStyles;