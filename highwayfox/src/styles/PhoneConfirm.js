import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#fff',
        alignItems: 'center',
        padding: 32
    },
    title: {
        fontSize: 32,
        color: '#FF8800',
        marginTop: 48
    },
    subtitle: {
        fontSize: 16,
        color: '#412300',
        marginTop: 16,
        width: 230,
        textAlign: 'center'
    },
    inputField: {
        flexDirection: 'row',
        display: 'flex',
        width: '100%',
        borderRadius: 100,
        backgroundColor: '#FFF',
        padding: 16,
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        marginTop: 16,
        shadowColor: "#C5C5C5",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,

        elevation: 6,
        alignItems: 'center'
    },
    input: {
        color: '#ABA9B9',
        width: '100%',
        fontSize: 20,
        marginLeft: 10
    },
    codeOfPhone: {
        fontSize: 20,
        color: '#412300',
        marginLeft: 10
    },
    info: {
        position: 'absolute',
        zIndex: 100,
        bottom: 20,
        color: '#ABA9B9',
        fontSize: 16
    }
});

export default styles;