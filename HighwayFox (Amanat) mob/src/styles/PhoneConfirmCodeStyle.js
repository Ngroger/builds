import { StyleSheet } from "react-native";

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
    cell: {
        width: 70,
        height: 70,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E7E6ED',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.32,
        shadowRadius: 5.46,
        fontSize: 48,
        elevation: 6,
        backgroundColor: '#FFF',
        color: '#412300',
        textAlign: 'center',
        padding: 6
    },
    codeFieldRoot: {
        width: '100%',
        justifyContent: 'space-evenly',
        marginTop: 16
    },
    dot: {
        backgroundColor: '#412300',
        height: 20,
        width: 20,
        borderRadius: 100,
        position: 'absolute',
        margin: 25
    },
    backToPhone: {
        color: '#412300',
        textAlign: 'center',
        fontSize: 16,
        textDecorationLine: 'underline'
    },
    buttonBackToPhone: {
        width: '100%',
        position: 'absolute',
        zIndex: 1000,
        bottom: 20
    }
});

export default styles;