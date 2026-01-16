import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
    },
    navbar: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingVertical: '36@msr',
        paddingHorizontal: '36@msr',
        position: 'absolute',
        zIndex: 100,
        justifyContent: 'center',
    },
    menuIconContainer: {
        position: 'absolute',
        left: '5%', // Отступ слева на 5% ширины родительского контейнера
    },
    title: {
        fontSize: '18@s',
        color: '#412300',
        textAlign: 'center',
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
    inputContainer: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between'
    },
    addCardButton: {
        width: '100%',
        borderRadius: 24,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FF8800',
        position: 'absolute',
        zIndex: 1000,
        bottom: 80
    },
    buttonText: {
        color: '#FFF',
        fontSize: 20
    },
});

export default styles;