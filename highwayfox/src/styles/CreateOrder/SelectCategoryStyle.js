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
        width: '100%',
        justifyContent: 'center',
        position: 'absolute',
        zIndex: 100,
        backgroundColor: '#FFF',
        paddingTop: 36,
        paddingBottom: 16
    },
    title: {
        fontSize: 18,
        color: '#412300',
        textAlign: 'center',
        left: -10
    },
    cardContainer: {
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        marginTop: 60
    },
    activeCard: {
        borderRadius: 32,
        backgroundColor: '#FF8800',
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        marginTop: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,
        elevation: 5,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 36,
        paddingHorizontal: 24,
        width: '47%'
    },
    card: {
        borderRadius: 32,
        backgroundColor: '#FFF',
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        marginTop: 20,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,
        elevation: 5,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 36,
        paddingHorizontal: 24,
        width: '47%'
    },
    titleCategory: {
        fontSize: 18,
        color: '#412300',
        textAlign: 'center'
    },
    createOrderButton: {
        width: '90%',
        borderRadius: 24,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FF8800',
        marginTop: 20
    },
    buttonText: {
        color: '#FFF',
        fontSize: 20
    },
});

export default styles;