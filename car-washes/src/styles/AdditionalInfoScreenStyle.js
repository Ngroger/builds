import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        padding: 16,
        flex: 1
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
        padding: 16,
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
        width: '100%',
        padding: Platform.select({
            ios: 18,
            android: 12
        }),
        borderWidth: 1,
        borderRadius: 16,
        borderColor: colors.thinText
    },
    input: {
        width: '100%',
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore'
    },
    dropList: {
        width: '100%',
        padding: 12,
        borderBottomWidth: 1,
        borderRightWidth: 1,
        borderLeftWidth: 1,
        borderBottomLeftRadius: '16@s',
        borderBottomRightRadius: '16@s',
        borderColor: '#3D3D3D',
        position: 'relative', // Изменено с absolute на relative
        zIndex: 10,
        marginTop: -16, // Добавлен отрицательный marginTop для перемещения списка
    },
    dropListItem: {
        fontSize: '18@s',
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'ManporeLight',
    },
    fieldTitle: {
        fontFamily: 'ManporeSemibold',
        color: colors.text,
        fontSize: 18
    },
    line: {
        borderWidth: 0.5,
        borderColor: colors.text,
        width: '2%',
        borderRadius: 100
    },
    paymentsContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap'
    },
    payment: {
        padding: 10,
        paddingHorizontal: 14,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 12,
        margin: '4@msr'
    },
    paymentText: {
        fontSize: 16,
        color: colors.thinText,
        fontFamily: 'Manpore',
    },
    qrButton: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
        borderWidth: 1,
        borderColor: '#0F3DF3',
        borderRadius: 12,
        marginTop: 16
    },
    qrButtonText: {
        fontSize: 18,
        fontFamily: 'ManporeLight',
        color: "#FFF"
    },
    saveButton: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0F3DF3',
        width: '100%',
        padding: 16,
        borderRadius: 100,
        marginTop: 24,
        marginBottom: 48
    },
    saveButtonText: {
        fontSize: 18,
        color: '#FFF',
        fontFamily: 'ManporeSemibold'
    },
    qrContainer: {
        width: '100%',
        justifyContent:'center',
        alignItems: 'center',
        marginTop: 12
    },
    urlContainer: {
        width: '100%',
        padding: 12,
        borderWidth: 1,
        borderColor: colors.thinText,
        borderRadius: 12,
        marginTop: 12,
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    url: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore',
    },
    copyButton: {
        width: 30,
        height: 30,
        backgroundColor: colors.card,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default createStyles;