import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        padding: '18@msr'
    },
    buttonBack: {
        width: 50,
        height: 50,
        borderRadius: 1000,
        backgroundColor: colors.backButton,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 100,
        left: 16
    },
    header: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '18@msr',
        marginTop: Platform.OS === 'android' && '32@msr'
    },
    title: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore',
        textAlign: 'center',
    },
    subtitle: {
        fontFamily: 'ManporeLight',
        fontSize: 16,
        color: colors.text,
        textAlign: 'center'
    },
    field: {
        borderWidth: 1,
        borderColor: colors.thinText,
        borderRadius: 12
    },
    input: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'Manpore',
        width: '100%',
    },
    button: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0F3DF3',
        padding: 12,
        borderRadius: 12,
        marginVertical: 24
    },
    buttonText: {
        fontSize: 20,
        color: '#FFF',
        fontFamily: "Manpore"
    },
    deleteButton: {
        width: 35,
        height: 35,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#3D3D3D'
    }
});

export default createStyles;