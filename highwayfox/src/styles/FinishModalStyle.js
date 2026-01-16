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
        paddingVertical: 24,
        paddingHorizontal: 28
    },
    status: {
        fontSize: 24,
        color: '#412300',
        fontWeight: '600',
        marginTop: 24
    },
    title: {
        textAlign: 'center',
        color: '#412300',
        fontSize: 20,
        fontWeight: '400'
    },
    photoContainer: {
        width: '100%',
        flexWrap: 'wrap',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        marginTop: 10
    },
    photo: {
        width: 125,
        height: 125,
        borderRadius: 26,
        marginLeft: 10,
        marginTop: 10
    },
    buttonConfirm: {
        backgroundColor: '#FF8800',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 28,
        padding: 20,
        marginTop: 10,
        width: '100%'
    },
    buttonConfirmText: {
        color: '#FFF',
        fontSize: 18
    },
    arbitration: {
        color: '#412300',
        fontSize: 18,
        textDecorationLine: 'underline'
    }
});

export default styles;