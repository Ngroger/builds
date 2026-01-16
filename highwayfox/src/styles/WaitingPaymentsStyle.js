import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
        width: '100%',
        height: '100%',
        position: 'absolute',
        zIndex: 10000,
        justifyContent: 'center',
        alignItems: 'center'
    },
    container: {
        position: 'absolute',
        zIndex: 100000,
        backgroundColor: '#FFF',
        borderRadius: 48,
        padding: 16,
        width: 330,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 56
    },
    status: {
        fontSize: 24,
        color: '#412300',
        fontWeight: '600',
        marginTop: 24
    },
    desctiptionStatus: {
        fontSize: 18,
        color: '#412300',
        fontWeight: '300',
        marginTop: 6
    },
    countdown: {
        fontSize: 16,
        marginTop: 32,
        color: '#ABA9B9'
    },
});

export default styles;