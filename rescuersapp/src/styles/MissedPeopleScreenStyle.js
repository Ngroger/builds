import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
    },
    container: {
        width: '100%',
        paddingHorizontal: '24@msr'
    },
    filter: {
        fontSize: '18@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans'
    },
    card: {
        flexDirection: 'row',
        display: 'flex',
        width: '100%',
        marginVertical: '6@msr'
    },
    photo: {
        width: '80@vs',
        height: '80@vs',
        borderRadius: 12,
        backgroundColor: '#BDBDBD'
    },
    fullname: {
        fontSize: '16@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans'
    },
    infoTitle: {
        fontSize: '18@ms',
        color: 'rgba(31, 31, 31, 0.5)',
        fontFamily: 'NotoSans'
    },
    description: {
        fontSize: '16@ms',
        color: 'rgba(31, 31, 31, 0.5)',
        fontFamily: 'NotoSans'
    },
    info: {
        fontSize: '12@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans'
    },
    authorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex'
    },
    photoProfile: {
        width: '40@vs',
        height: '40@vs',
        backgroundColor: 'rgba(125, 143, 157, 1)',
        borderRadius: 1000
    },
    typeOfAccount: {
        fontSize: '14@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans'
    },
    comment: {
        marginVertical: '6@msr'
    },
    date: {
        fontSize: '16@ms',
        color: 'rgba(31, 31, 31, 0.3)',
        fontFamily: 'NotoSans',
        marginTop: '8@msr'
    },
    title: {
        fontSize: '20@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSansMedium',
        marginTop: '8@msr'
    },
    photoPreview: {
        width: '100%',
        height: '150@vs',
        backgroundColor: '#BDBDBD',
        marginVertical: '12@msr'
    },
    field: {
        width: '100%',
        borderBottomColor: 'rgba(31, 31, 31, 0.3)',
        borderBottomWidth: 1,
        paddingVertical: Platform.select({
            ios: '8@msr',
            android: '6@msr'
        })
    },
    fieldTitle: {
        fontSize: '16@ms',
        color: 'rgba(31, 31, 31, 0.7)',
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
        color: 'rgba(31, 31, 31)',
        fontFamily: 'NotoSans',
        width: '100%',
        marginTop: '2@msr'
    },
    buttonContainer: {
        width: '100%',
        position: 'absolute',
        zIndex: 100,
        bottom: 0,
        paddingHorizontal: 24
    },
    button: {
        width: '100%',
        padding: '16@msr',
        borderRadius: 1000,
        backgroundColor: 'rgba(225, 55, 55, 1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: '24@msr'
    },
    buttonText: {
        fontSize: '18@ms',
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'NotoSans',
    },
    addIcon: {
        width: '20@vs',
        height: '20@vs',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100,
        backgroundColor: 'rgba(225, 55, 55, 1)',
        marginLeft: '6@msr',
        flexShrink: 1
    },
    noListTitle: {
        fontSize: '16@ms',
        color: '#141414',
        fontFamily: 'NotoSansMedium',
        textAlign: 'center',
        textAlignVertical: 'center'
    },
    noListSubtitle: {
        fontSize: '14@ms',
        color: '#141414',
        fontFamily: 'NotoSans',
        textAlign: 'center',
        textAlignVertical: 'center'
    }
});

export default styles;