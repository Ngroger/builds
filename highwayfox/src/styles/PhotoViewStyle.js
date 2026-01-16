import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    background: {
        width: '100%',
        position: 'absolute',
        zIndex: 100000000000000,
        backgroundColor: 'rgba(0, 0, 0, 0.50)',
        height: '100%'
    },
    title: {
        fontSize: 20,
        marginLeft: 10,
        fontWeight: '400',
        color: '#412300'
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain'
    }
});

export default styles;