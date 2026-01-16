import { Platform } from "react-native";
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
    field: {
        width: '100%',
        padding: Platform.select({
            ios: '20@msr',
            android: '16@msr'
        }),
        backgroundColor: '#FFF',
        borderRadius: 28,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
        paddingHorizontal: 24,
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    input: {
        fontSize: 18,
        width: 250
    },
    buttonSave: {
        width: '100%',
        padding: 16,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#412300',
        borderRadius: 100,
        marginTop: 20
    },
    buttonSaveText: {
        fontSize: 24,
        color: '#FFF'
    }
});

export default styles;