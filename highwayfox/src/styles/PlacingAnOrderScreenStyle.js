import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
    },
    navbar: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        backgroundColor: '#FFF',
        justifyContent: 'center',
        marginTop: 36,
        marginBottom: 12
    },
    title: {
        fontSize: 18,
        color: '#412300',
        textAlign: 'center',
    },
    subtitle: {
        textAlign: 'center',
        fontSize: 18,
        color: '#412300',
        marginTop: 12,
        fontWeight: '300'
    },
    fromContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
    },
    toContainer: {
        display: 'flex',
        flexDirection: 'row',
        marginTop: 5,
        alignItems: 'center'
    },
    icon: {
        width: 40,
        height: 40,
        borderRadius: 100,
        backgroundColor: '#FF8800',
        justifyContent: 'center',
        alignItems: 'center'
    },
    input: {
        fontSize: 20,
        color: '#ABA9B9',
        marginLeft: 12,
        width: '60%',
        fontWeight: '400'
    },
    fieldsContainer: {
        width: '100%',
        borderRadius: 24,
        backgroundColor: '#FFF',
        padding: 24,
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

        elevation: 6
    },
    sizesContainer: {
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    button: {
        width: '100%',
        borderRadius: 24,
        padding: 24,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FF8800'
    },
    buttonText: {
        color: '#FFF',
        fontSize: 20
    },
    checkContainer: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 6
    },
    checkTitle: {
        fontSize: 18,
        color: '#412300'
    },
    checkbox: {
        width: 25,
        height: 25,
        borderWidth: 2.5,
        borderColor: '#FF8800',
        borderRadius: 4,
        marginTop: 10
    },
    activeCheckbox: {
        width: 25,
        height: 25,
        backgroundColor: '#FF8800',
        borderRadius: 4,
        marginTop: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    mapButton: {
        borderLeftWidth: 0.5,
        borderLeftColor: '#dfdee7',
        paddingHorizontal: 10,
        paddingVertical: 6,
        fontSize: 18,
        color: '#412300'
    },
    mapButtonText: {

    },
    costContainer: {
        backgroundColor: '#E9F5EE',
        width: '100%',
        paddingHorizontal: 24,
        paddingVertical: 20,
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 16
    },
    costTitle: {
        color: '#412300',
        fontSize: 20,
        fontWeight: '400'
    },
    cost: {
        color: '#412300',
        fontSize: 20,
        fontWeight: '700'
    }
});

export default styles;