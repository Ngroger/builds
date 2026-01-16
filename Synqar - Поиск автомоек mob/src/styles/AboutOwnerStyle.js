import { StyleSheet } from 'react-native';

const createStyles = (colors) => StyleSheet.create({
    blurContainer: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        zIndex: 1000,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(16, 16, 16, 0.2)',
        overflow: 'hidden',
        padding: 20
    },
    closeButton: {
        position: 'absolute',
        zIndex: 100,
        width: '100%',
        height: '100%'
    },
    container: {
        backgroundColor: colors.background,
        padding: 16,
        position: 'absolute',
        zIndex: 1000,
        width: '100%',
        borderRadius: 24
    },
    title: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'Manpore',
        textAlign: 'center'
    },
    infoText: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'ManporeLight'
    },
    qrCode: {
        width: 150,
        height: 150,
        backgroundColor: '#BDBDBD',
        marginTop: 16,
    }
});

export default createStyles;