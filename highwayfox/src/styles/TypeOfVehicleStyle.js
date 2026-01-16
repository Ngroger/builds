import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    input: {
        color: '#ABA9B9',
        width: '100%',
        fontSize: 18,
        marginLeft: 10,
        fontWeight: '300'
    },
    selectorField: {
        width: '100%',
        borderRadius: 100,
        backgroundColor: '#FFF',
        padding: 20,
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
    selectorContent: {
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center'
    },
    activeSelectorContent: {
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center',
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#DFDEE7'
    },
    buttonText: {
        color: '#FFF',
        fontSize: 18
    },
    selectContainer: {
        flexDirection: 'row',
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 12
    },
    selectTitle: {
        fontSize: 20,
        color: '#412300',
    },
    selectButton: {
        borderWidth: 2,
        borderColor: '#FF8800',
        borderRadius: 4,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        left: 12
    },
    activeSelectButton: {
        backgroundColor: '#FF8800',
        borderRadius: 4,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        left: 12
    },
});

export default styles;