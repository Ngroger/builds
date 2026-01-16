import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        padding: 18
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
        padding: 18,
        marginTop: Platform.OS === 'android' && '32@msr'
    },
    title: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore',
        textAlign: 'center',
    },
    subtitle: {
        fontFamily: 'ManporeLight',
        fontSize: 16,
        color: colors.text,
        textAlign: 'center'
    },
    button: {
        width: '100%',
        padding: 20,
        backgroundColor: '#0F3DF3',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 1000,
        marginTop: 16
    },
    buttonText: {
        fontSize: '18@s',
        color: '#FFF',
        fontFamily: 'ManporeSemibold'
    },
    accorion: {
        borderWidth: 1,
        borderColor: colors.card,
        width: '100%',
        borderRadius: 12,
        marginBottom: 16
    },
    question: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore',
        width: '85%'
    },
    accorionContent: {
        width: '100%',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 12,
        borderRadius: 12,
        backgroundColor: colors.card
    }
});

export default createStyles;