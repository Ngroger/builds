import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF'
    },
    container: {
        paddingHorizontal: 24,
        alignItems: 'center'
    },
    navbar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginTop: Platform.OS === 'android' ? '48@msr' : '24@msr',
        position: 'absolute',
        zIndex: 100
    },
    leftIconWrapper: {
        position: 'absolute',
        zIndex: 10,
        left: 0
    },

    title: {
        fontSize: '18@s',
        color: '#412300'
    },
    subtitle: {
        textAlign: 'center',
        fontSize: 18,
        color: '#412300',
        marginTop: 80,
        fontWeight: '300'
    },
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
        fontSize: 18,
        marginLeft: 10,
        fontWeight: '300'
    },
    fieldsContainer: {
        width: '100%',
        justifyContent: 'space-between',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center'
    },
    selectorField: {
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
    selectorContent: {
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center'
    },
    activeSelectorContent: {
        flexDirection: 'row',
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center',
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#DFDEE7'
    },
    pickPhoto: {
        borderRadius: 100,
        padding: 4,
        backgroundColor: '#FF8800',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pickPhotoText: {
        marginTop: 6,
        fontSize: 16,
        fontWeight: '300',
        color: '#ABA9B9'
    },
    acceptButton: {
        backgroundColor: '#FF8800',
        borderRadius: 20,
        width: '100%',
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20
    },
    buttonText: {
        color: '#FFF',
        fontSize: 18
    },
    selectContainer: {
        flexDirection: 'row',
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical: 10
    },
    selectTitle: {
        fontSize: 20,
        color: '#412300',
    },
    selectButton: {
        borderWidth: 2,
        borderColor: '#FF8800',
        borderRadius: 4,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        left: 12
    },
    activeSelectButton: {
        borderWidth: 2,
        backgroundColor: '#FF8800',
        borderRadius: 4,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        left: 12
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 32,
        position: 'absolute',
        zIndex: 100,
        resizeMode: 'cover',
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
});

export default styles;