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
        padding: 20,
        width: 330,
        justifyContent: 'center',
        alignItems: 'center',
    },
    photo: {
        width: 100,
        height: 100,
        backgroundColor: '#BDBDBD',
        borderRadius: 28,
        marginTop: 48
    },
    title: {
        fontSize: 20,
        color: '#412300',
        fontWeight: '500',
        marginTop: 20
    },
    ratingContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 10
    },
    inputField: {
        width: '100%',
        height: 150,
        borderRadius: 28,
        backgroundColor: '#FFF',
        padding: 16,
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        marginTop: 20,
        shadowColor: "#C5C5C5",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,

        elevation: 6,
    },
    input: {
        color: '#ABA9B9',
        width: '100%',
        fontSize: 20,
        height: '100%',
        textAlignVertical: 'top',
        fontWeight: '300'
    },
    buttonConfirm: {
        backgroundColor: '#FF8800',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 28,
        padding: 24,
        marginTop: 24,
        width: '100%'
    },
    buttonConfirmText: {
        color: '#FFF',
        fontSize: 18
    },
});

export default styles;