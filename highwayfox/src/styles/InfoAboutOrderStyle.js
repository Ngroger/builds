import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF'
    },
    navbar: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'center',
        marginTop: 36,
        marginBottom: 16
    },
    title: {
        fontSize: 18,
        color: '#412300',
        textAlign: 'center',
        left: -10
    },
    contentTitle: {
        fontSize: 18,
        fontWeight: '300',
        color: '#412300',
        textAlign: 'center'
    },
    boxesContainer: {
        flexDirection: 'row',
        display: 'flex',
        borderBottomWidth: 0.5,
        borderBottomColor: '#412300',
        width: '100%',
        flexWrap: 'wrap',
        paddingBottom: 16
    },
    box: {
        backgroundColor: '#FFF',
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 6,
        paddingHorizontal: 16,
        marginRight: 10, // Отступ между категориями
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        shadowColor: '#C5C5C5',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.0,
        elevation: 6,
        flexDirection: 'row',
        display: 'flex',
        marginTop: 10
    },
    boxInfo: {
        fontSize: 20,
        fontWeight: '300'
    }
});

export default styles;
