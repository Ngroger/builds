import { StyleSheet } from 'react-native';

const createStyles = (colors) => StyleSheet.create({
    map: {
        width: '100%',
        height: '100%',
        flex: 1
    },
    marker: {
        width: 30,
        height: 30,
        borderRadius: 100,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center'
    },
    dot: {
        width: 15,
        height: 15,
        backgroundColor: '#0F3DF3',
        borderRadius: 100
    },
    myLocation: {
        position: 'absolute',
        zIndex: 10,
        width: 50,
        height: 50,
        borderRadius: 100,
        backgroundColor: colors.background,
        bottom: 96,
        right: 24,
        justifyContent: 'center',
        alignItems: 'center'
    },
    myMarker: {
        width: 35,
        height: 35,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0F3DF3'
    }
});

export default createStyles;