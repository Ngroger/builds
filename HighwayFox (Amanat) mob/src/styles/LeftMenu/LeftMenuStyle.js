import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        position: 'absolute',
        zIndex: 1000
    },
    container: {
        position: 'absolute',
        zIndex: 10000,
        left: 0,
        height: '100%',
        borderTopRightRadius: 36,
        borderBottomRightRadius: 36,
        backgroundColor: '#FFF',
        width: '90%'
    },
    header: {
        width: '100%',
        borderTopRightRadius: 36,
        backgroundColor: '#2A8E53',
        paddingHorizontal: 24,
        paddingVertical: 56
    },
    photoContainer: {
        borderWidth: 2,
        borderColor: '#FFF',
        borderRadius: 36,
        width: 160,
        height: 160,
        padding: 4,
        justifyContent: 'center',
        alignItems: 'center'
    },
    photo: {
        width: 150,
        borderRadius: 32,
        backgroundColor: '#BDBDBD',
        height: 150
    },
    editPhoto: {
        padding: 12,
        backgroundColor: '#FF8800',
        borderRadius: 100,
        position: 'absolute',
        zIndex: 100000,
        right: -15,
        top: -15,
        borderWidth: 2,
        borderColor: '#FFF'
    },
    infoText: {
        color: '#FFF',
        fontSize: 24,
        marginTop: 16
    },
    button: {
        paddingHorizontal: 16,
        paddingVertical: 12
    },
    buttonText: {
        color: '#412300',
        fontSize: 20,
    }
});

export default styles;