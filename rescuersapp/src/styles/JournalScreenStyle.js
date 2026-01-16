import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        width: '100%',
        paddingHorizontal: '24@msr',
    },
    filters: {
        paddingBottom: '12@msr'
    },
    filter: {
        fontSize: '18@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans'
    },
    journalCard: {
        width: '100%',
        padding: '12@msr',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
        marginBottom: '8@msr'
    },
    journalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
        justifyContent: 'space-between'
    },
    address: {
        fontSize: '16@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans',
        flexShrink: 1
    },
    time: {
        color: 'rgba(31, 31, 31, 0.7)',
        fontSize: '14@ms',
        fontFamily: 'NotoSans'
    },
    journalInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
        justifyContent: 'space-between'
    },
    status: {
        color: colors.text,
        fontSize: '14@ms',
        fontFamily: 'NotoSans',
        opacity: 0.7
    },
    numberOfJournal: {
        color: colors.text,
        fontSize: '14@ms',
        fontFamily: 'NotoSans'
    },
    currentStatus: {
        color: 'rgba(225, 55, 55, 0.8)',
        fontSize: '14@ms',
        fontFamily: 'NotoSans',
        marginLeft: '4@s'
    },
    text: {
        color: colors.text,
        fontSize: '14@ms',
        fontFamily: 'NotoSans'
    },
    navbar: {
        width: '100%',
        justifyContent: 'space-between',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: '24@msr',
        paddingTop: Platform.OS === 'android' && '36@msr'
    },
    goBack: {
        height: '20@vs',
        width: '20@vs',
        backgroundColor: colors.card,
        borderRadius: 1000,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        elevation: 5,
    },
    title: {
        fontSize: '20@ms',
        color: colors.text,
        fontFamily: 'NotoSans',
        marginLeft: '6@msr'
    },
    profile: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        marginVertical: '8@msr'
    },
    photoProfile: {
        height: 40,
        width: 40,
        backgroundColor: '#BDBDBD',
        borderRadius: 1000
    },
    fullname: {
        fontSize: '16@ms',
        color: colors.text,
        fontFamily: 'NotoSansMedium'
    },
    number: {
        fontSize: '16@ms',
        color: colors.thinText,
        fontFamily: 'NotoSans',
    },
    field: {
        width: '100%',
        borderBottomColor: colors.thinText,
        borderBottomWidth: 1,
        paddingVertical: '8@msr'
    },
    fieldTitle: {
        fontSize: '16@ms',
        color: colors.text,
        opacity: 0.7,
        fontFamily: 'NotoSans'
    },
    fieldContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    input: {
        fontSize: '18@ms',
        color: colors.text,
        fontFamily: 'NotoSans',
        width: '100%'
    },
    buttonContainer: {
        width: '100%',
        padding: 16,
        position: 'absolute',
        zIndex: 100,
        bottom: 0
    },
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(225, 55, 55, 1)',
        marginBottom: 12,
        padding: 16,
        borderRadius: 1000
    },
    buttonText: {
        fontSize: '18@ms',
        color: '#FFF',
        fontFamily: 'NotoSans'
    }
});

export default createStyles;