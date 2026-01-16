import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
    inputField: {
        width: '100%',
        borderRadius: 100,
        backgroundColor: '#FFF',
        padding: Platform.select({
            ios: '18@msr',
            android: '12@msr'
        }),
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        marginTop: 16,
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
    pickPhoto: {
        borderRadius: 100,
        padding: 4,
        backgroundColor: '#FF8800',
        justifyContent: 'center',
        alignItems: 'center',
    },
    deletePhoto: {
        borderRadius: 100,
        padding: 4,
        backgroundColor: '#FF8800',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 1000
    },
    pickPhotoText: {
        marginTop: 6,
        fontSize: 16,
        color: '#ABA9B9'
    },
    buttonConfirm: {
        backgroundColor: '#FF8800',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        padding: 20,
    },
    buttonConfirmText: {
        color: '#FFF',
        fontSize: 18
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 32,
        position: 'absolute',
        zIndex: 100
    },
    imageContainer: {
        width: '100%',
        height: 150,
        borderRadius: 32,
        backgroundColor: '#FFF',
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
        justifyContent: 'center',
        alignItems: 'center'
    },
    checkboxContainer: {
        width: '100%',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        marginTop: 10
    },
    checkbox: {
        width: 25,
        height: 25,
        borderWidth: 2.5,
        borderColor: '#FF8800',
        borderRadius: 6
    },
    activeCheckbox: {
        width: 25,
        height: 25,
        backgroundColor: '#FF8800',
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center'
    },
    titleCheckbox: {
        fontSize: 16,
        fontWeight: '300',
        alignItems: 'center',
        width: 250,
        marginLeft: 10
    }
});

export default styles;