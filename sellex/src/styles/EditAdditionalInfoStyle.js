import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        width: '100%',
        height: '100%',
        position: 'absolute',
        zIndex: 100,
        justifyContent: 'center',
        alignItems: 'center'
    },
    container: {
        backgroundColor: '#fff',
        width: '90%',
        padding: 16,
        borderRadius: 16,
        position: 'absolute',
        zIndex: 1000,
    },
    navbar: {
        borderBottomColor: '#BDBDBD',
        borderBottomWidth: 1,
        paddingHorizontal: 8,
        paddingBottom: 16
    },
    title: {
        fontFamily: 'Cambria',
        color: '#000',
        fontSize: 24
    },
    subtitle: {
        fontFamily: 'Cambria',
        color: 'rgba(0, 0, 0, 0.5)',
        fontSize: 16
    },
    field: {
        borderWidth: 1,
        borderRadius: 15,
        borderColor: '#FB851E',
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginTop: 20,
        padding: 12
    },
    titleField: {
        backgroundColor: '#FFF',
        padding: 2,
        paddingHorizontal: 6,
        color: '#FB851E',
        position: 'absolute',
        zIndex: 100,
        top: -10,
        left: 10
    },
    input: {
        fontFamily: 'Cambria',
        color: 'rgba(0, 0, 0, 0.5)',
        fontSize: 18
    },
    currency: {
        borderLeftColor: '#FB851E',
        borderLeftWidth: 1,
        fontFamily: 'Cambria',
        paddingLeft: 10,
        fontSize: 20,
        color: '#FB851E'
    },
    buttonContainer: {
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 16
    },
    saveButton: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        width: '48%',
        backgroundColor: '#FB851E',
        borderRadius: 100

    },
    saveButtonText: {
        fontFamily: 'CambriaBold',
        fontSize: 20,
        color: '#fff'
    },
    cancelButton: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        width: '48%',
        borderWidth: 1,
        borderColor: '#FB851E',
        borderRadius: 100

    },
    cancelButtonText: {
        fontFamily: 'CambriaBold',
        fontSize: 20,
        color: '#FB851E'
    },
    fieldContainer: {
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    error: {
        fontFamily: 'Cambria',
        color: '#FF0000',
        textAlign: 'center',
        fontSize: 16,
        marginVertical: 6
    }
});

export default styles;