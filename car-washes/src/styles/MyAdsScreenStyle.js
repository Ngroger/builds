import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";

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
        padding: 10,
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
    card: {
        marginVertical: 6
    },
    imageContainer: {
        width: '100%',
        height: '170@vs',
        position: 'relative'
    },
    previewImage: {
        width: '100%',
        height: '100%',
        borderRadius: 32,
        backgroundColor: '#3D3D3D'
    },
    imageHeader: {
        width: "100%",
        position: 'absolute',
        zIndex: 1000,
        padding: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    rateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 100,
        backgroundColor: 'rgba(16, 16, 16, 0.9)',
        alignSelf: 'flex-start'
    },
    rate: {
        marginLeft: 6,
        fontSize: 24,
        color: colors.text,
        fontFamily: 'Manpore'
    },
    cardTitle: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
    },
    info: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: 10
    },
    button: {
        width: '100%',
        padding: 16,
        borderWidth: 1,
        borderColor: '#0F3DF3',
        borderRadius: 12
    },
    buttonText: {
        fontSize: 18,
        color: '#FFF',
        textAlign: 'center',
        textAlignVertical: 'center'
    },
    fieldTitle: {
        fontSize: '18@s',
        color: '#FFF',
        fontFamily: 'Manpore',
        marginBottom: 6
    },
    field: {
        backgroundColor: 'rgba(61, 61, 61, 1)',
        padding: 12,
        borderRadius: 12,
        width: '100%',
        marginBottom: 16
    },
    input: {
        fontSize: '18@s',
        color: colors.text,
        fontFamily: 'ManporeLight'
    },
    serviceField: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#3D3D3D',
        borderRadius: 12
    },
    serviceFieldContainer: {
        padding: 12,
        width: '100%',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#3D3D3D'
    },
    error: {
        fontSize: 18,
        color: '#FF0000',
        fontFamily: 'ManporeLight',
        textAlign: 'center',
        marginTop: 6
    }
});

export default createStyles;