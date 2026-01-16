import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    background: {
        width: '100%',
        position: 'absolute',
        justifyContent: 'center',
        zIndex: 1000000000000,
        alignItems: 'center',
        padding: 16,
        height: '100%'
    },
    container: {
        position: 'absolute',
        zIndex: 1000000000000000,
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 24,
        top: 80,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24
    },
    title: {
        fontSize: 20,
        marginLeft: 10,
        fontWeight: '400',
        color: '#412300'
    }
});

export default styles;