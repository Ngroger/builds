import { ScaledSheet } from 'react-native-size-matters';

const createStyles = (colors) => ScaledSheet.create({
    backgroundBlur: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        backgroundColor: 'rgba(16, 16, 16, 0.4)'
    },
    containerModal: {
        width: '100%',
        padding: 24,
        backgroundColor: colors.background,
        position: 'absolute',
        zIndex: 1000,
        bottom: 0,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24
    },
    modalTitle: {
        fontSize: '18@s',
        fontFamily: 'Manpore',
        color: colors.text
    },
    button: {
        width: '100%',
        padding: 16,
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
    chooise: {
        borderWidth: 1,
        borderColor: colors.thinText,
        padding: 12,
        borderRadius: 12,
        marginTop: 12,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        justifyContent: 'space-between'
    },
    choiseTitle: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'ManporeLight'
    },
    selector: {
        width: 25,
        height: 25,
        backgroundColor: colors.backButton,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center'
    },
    dot: {
        width: 15,
        height: 15,
        borderRadius: 100,
        backgroundColor: '#0F3DF3'
    },
});

export default createStyles;