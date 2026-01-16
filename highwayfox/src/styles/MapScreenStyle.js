import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    navbar: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingVertical: 36,
        paddingHorizontal: 36,
        position: 'absolute',
        zIndex: 100,
        justifyContent: 'center'
    },
    title: {
        fontSize: 18,
        color: '#412300',
        textAlign: 'center',
        left: -10
    },
    bottomMenu: {
        bottom: 0,
        position: 'absolute',
        zIndex: 100,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        backgroundColor: '#FFF',
        paddingHorizontal: 24,
        paddingVertical: 28,
        width: '100%'
    },
    locationContainer: {
        marginTop: 10,
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    location: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
    },
    address: {
        color: '#412300',
        fontSize: 18,
        marginLeft: 20,
        width: 200
    },
    createOrderButton: {
        width: '100%',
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
    uncorrectData: {
        textAlign: 'center',
        fontSize: 18,
        marginTop: 10,
        textDecorationLine: 'underline',
        color: '#412300'
    },
    timeContainer: {
        width: '100%',
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    titleLoad: {
        fontSize: 20,
        color: '#412300',
        fontWeight: '500'
    },
    timeDate: {
        fontSize: 16,
        color: '#412300',
        marginLeft: 6
    },
    addressContainer: {
        width: '100%',
        padding: 16,
        backgroundColor: '#FFF',
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2, },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        marginTop: 10
    }
});


export default styles;