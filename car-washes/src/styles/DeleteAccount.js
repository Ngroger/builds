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
        position: 'absolute',
        zIndex: 1000,
        width: '85%',
        borderRadius: 24
    },
    title: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'Manpore',
        textAlign: 'center'
    },
    subtitle: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'ManporeLight',
        textAlign: 'center',
        marginVertical: 12
    },
    buttonsContainers: {
        borderTopColor: colors.thinText,
        borderTopWidth: 1,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        display: 'flex'
    }
});

export default createStyles;