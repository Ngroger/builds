import { ScaledSheet } from 'react-native-size-matters';

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        padding: '18@msr'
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
        marginTop: 24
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
    field: {
        width: '100%',
        backgroundColor: colors.card,
        padding: '8@msr',
        paddingHorizontal: '12@msr',
        borderRadius: 12,
        marginBottom: 16
    },
    input: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'Manpore'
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
    }
});

export default createStyles;