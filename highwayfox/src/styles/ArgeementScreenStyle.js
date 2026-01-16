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
        paddingVertical: 36,
        position: 'absolute',
        justifyContent: 'center',
        zIndex: 100,
    },
    title: {
        fontSize: 18,
        color: '#412300',
        left: -10
    },
    subtitle: {
        width: '100%',
        fontSize: 20,
        color: '#412300',
        fontWeight: '300'
    }
});

export default styles;