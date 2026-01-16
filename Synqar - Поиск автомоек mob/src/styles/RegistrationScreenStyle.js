import { ScaledSheet } from 'react-native-size-matters';
import { Platform } from 'react-native';

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    buttonBack: {
        width: 50,
        height: 50,
        borderRadius: 1000,
        backgroundColor: colors.backButton,
        justifyContent: 'center',
        alignItems: 'center'
    },
    header: {
        paddingHorizontal: 16,
        paddingVertical: 32,
        alignItems: 'flex-end'
    },
    skipText: {
        fontSize: 16,
        color: colors.thinText,
        fontFamily: 'Manpore'
    },
    container: {
        width: '100%',
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 28,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
    },
    fieldsContainer: {
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
        display: 'flex',
    },
    field: {
        backgroundColor: colors.card,
        padding: Platform.select({
            ios: '18@msr',
            android: '10@msr',
        }),
        borderRadius: 10,
        width: '100%',
        marginTop: 16
    },
    input: {
        fontSize: 16,
        color: colors.text,
        fontFamily: 'Manpore',
        width: '90%'
    },
    buttonNext: {
        borderRadius: 1000,
        padding: Platform.select({
            ios: '20@msr',
            android: '16@msr'
        }),
        backgroundColor: 'rgba(15, 61, 243, 1)',
    },
    buttonNextText: {
        textAlign: 'center',
        fontSize: 16,
        fontFamily: 'ManporeSemibold',
        color: 'rgba(255, 255, 255, 1)'
    },
    argeement: {
        textAlign: 'center',
        color: colors.thinText,
        marginTop: 6,
        fontFamily: 'Manpore'
    },
    login: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
        justifyContent: 'center',
        position: 'absolute',
        zIndex: -1,
        bottom: 32
    },
    haveAccount: {
        fontSize: 18,
        color: colors.thinText,
        fontFamily: 'Manpore'
    },
    loginButtonText: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore'
    },
    recoveryPass: {
        fontSize: 16,
        color: colors.text,
        fontFamily: 'Manpore',
        marginTop: 6
    },
    subtitle: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore',
        marginTop: 4
    },
    root: { flex: 1, padding: 20 },
    codeFieldRoot: { marginTop: 6 },
    cell: {
        width: 55,
        height: 50,
        lineHeight: 38,
        fontSize: 24,
        borderWidth: 2,
        borderRadius: 12,
        borderColor: colors.background,
        backgroundColor: colors.card,
        textAlign: 'center',
        textAlignVertical: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Manpore',
        color: colors.text
    },
    focusCell: {
        borderColor: 'rgba(15, 61, 243, 1)',
    },
    error: {
        fontFamily: 'ManporeLight',
        color: '#FF6464',
        fontSize: 16,
        textAlign: 'center',
        marginVertical: 6
    }
});

export default createStyles;