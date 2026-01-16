import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        padding: 18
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
    buttonDelete: {
        width: 50,
        height: 50,
        borderRadius: 1000,
        backgroundColor: colors.backButton,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        zIndex: 100,
        right: 16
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
    card: {
        marginVertical: 6
    },
    imageContainer: {
        width: '100%',
        height: 200,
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
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore'
    },
    cardTitle: {
        fontSize: 20,
        color: 'rgba(255, 255, 255, 1)',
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
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20
    },
    buttonText: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 1)',
        textAlign: 'center',
        textAlignVertical: 'center'
    },
    fieldTitle: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore',
        marginBottom: 6
    },
    field: {
        backgroundColor: colors.card,
        padding: Platform.select({
            ios: 16,
            android: 8
        }),
        borderRadius: 12,
        width: '100%',
        marginBottom: 16
    },
    input: {
        fontSize: 18,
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
    selectPhoto: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 12
    },
    buttonContainer: {
        width: '100%',
        paddingHorizontal: 16
    },
    photoContainer: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 12
    },
    photo: {
        width: '100%',
        height: '100%',
        borderRadius: 12
    },
    photoBack: {
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: 12,
        position: 'absolute',
        zIndex: 1
    },
    deletePhoto: {
        position: 'absolute',
        zIndex: 10
    },
    address: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'Manpore',
        marginTop: 4
    },
    marker: {
        width: 30,
        height: 30,
        borderRadius: 100,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center'
    },
    dot: {
        width: 15,
        height: 15,
        backgroundColor: '#0F3DF3',
        borderRadius: 100
    }
});

export default createStyles;