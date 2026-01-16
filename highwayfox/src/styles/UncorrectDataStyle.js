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
    subtitle: {
        textAlign: 'center',
        color: '#412300',
        fontSize: 18,
        fontWeight: '300',
        marginTop: 16
    },
    costContainer: {
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#DFDEE7',
        paddingVertical: 12,
        marginTop: 28
    },
    costTitle: {
        fontSize: 20,
        color: '#412300',
        fontWeight: '400'
    },
    cost: {
        fontSize: 20,
        color: '#412300',
        fontWeight: '500'
    },
    buttonConfirm: {
        backgroundColor: '#FF8800',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 28,
        padding: 20,
        marginTop: 24,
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