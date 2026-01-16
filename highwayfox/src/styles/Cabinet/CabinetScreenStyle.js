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
        paddingHorizontal: '36@msr',
        position: 'absolute',
        zIndex: 100,
        justifyContent: 'center',
        marginTop: '36@msr'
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
    infoContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    photoContainer: {
        borderWidth: 2,
        borderColor: '#FFF',
        borderRadius: 36,
        width: '160@s',
        height: '160@s',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '80@msr',
        shadowColor: "#C5C5C5",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,

        elevation: 6,
    },
    photo: {
        width: '150@s',
        borderRadius: 32,
        backgroundColor: '#BDBDBD',
        height: '150@s'
    },
    editPhoto: {
        padding: '12@msr',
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
        color: '#412300',
        fontSize: '24@s',
        marginTop: '6@msr'
    },
    field: {
        width: '100%',
        borderRadius: 100,
        backgroundColor: '#FFF',
        padding: '20@msr',
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        marginTop: '12@msr',
        shadowColor: "#C5C5C5",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,
        elevation: 6,
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between'
    },
    titleInfo: {
        color: '#412300',
        fontSize: '14@s'
    },
    info: {
        fontSize: '14@s',
        color: '#CAC9D3'
    },
    checkbox: {
        borderWidth: 2,
        borderColor: '#FF8800',
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        width: '20@s',
        height: '20@s',
        marginLeft: '6@msr'
    },
    dot: {
        backgroundColor: '#FF8800',
        borderRadius: 100,
        height: '10@s',
        width: '10@s'
    },
    addCardButton: {
        width: '100%',
        borderRadius: 24,
        padding: '18@s',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FF8800',
    },
    logoutButton: {
        padding: '18@s',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFF',
        fontSize: '20@s'
    },
    exitButton: {
        color: '#412300',
        textAlign: 'center',
        textDecorationLine: 'underline',
        fontSize: '18@s'
    },
    loaderContainer: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonsContainer: {
        position: 'absolute',
        zIndex: 100,
        bottom: 0,
        width: '100%',
        paddingHorizontal: '24@msr'
    }
});

export default styles;