import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    background: {
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
        width: '100%',
        height: '100%',
        position: 'absolute',
        zIndex: 10000,
        alignItems: 'center'
    },
    container: {
        position: 'absolute',
        zIndex: 100000,
        backgroundColor: '#FFF',
        borderRadius: 48,
        padding: 16,
        width: 330,
        position: 'fixed',
        marginTop: '20%'
    },
    title: {
        fontSize: 20,
        color: '#412300',
        textAlign: 'center'
    },
    closeButton: {
        position: 'absolute',
        zIndex: 100000,
        right: 16,
        top: 16
    },
    inputField: {
        width: '100%',
        borderRadius: 100,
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
        marginLeft: 14
    },
    volumeContainer: {
        width: '100%',
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginTop: 20,
        borderTopWidth: 0.5,
        borderBottomWidth: 0.5,
        borderColor: '#ABA9B9'
    },
    volumeTitle: {
        color: '#ABA9B9',
        fontSize: 24
    },
    volumeCount: {
        color: '#ABA9B9',
        fontSize: 24,
        fontWeight: 'bold'
    },
    buttonsContainer: {
        width: '100%',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 35
    },
    acceptButton: {
        backgroundColor: '#FF8800',
        borderRadius: 100,
        width: '75%',
        padding: 16,
        justifyContent: 'center',
        alignItems: 'center'
    },
    addButton: {
        backgroundColor: '#FF8800',
        borderRadius: 100,
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonText: {
        color: '#FFF',
        fontSize: 24
    },
    tabsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
        marginTop: 0,
        flexWrap: 'wrap'
    },
    tabs: {
        borderRadius: 100,
        borderWidth: 0.5,
        borderColor: '#aba9b9',
        backgroundColor: '#dfdee7',
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginLeft: 10,
        marginTop: 10
    },
    tabsText: {
        color: '#412300',
        fontSize: 18
    },
    closeTab: {
        width: 24,
        height: 24,
        position: 'absolute',
        zIndex: 1000,
        backgroundColor: '#FFF',
        borderRadius: 100,
        right: -10,
        borderWidth: 2,
        borderColor: '#dfdee7',
        top: -10,
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default styles;