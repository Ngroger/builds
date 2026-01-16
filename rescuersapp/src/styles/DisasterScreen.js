import { ScaledSheet } from 'react-native-size-matters';
import { Platform } from 'react-native';

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
    },
    container: {
        width: '100%',
        paddingHorizontal: '24@msr',
        marginTop: '80@msr'
    },
    header: {
        width: '100%',
        paddingHorizontal: '24@msr',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: '56@msr',
    },
    image: {
        width: '100%',
        height: '170@vs',
        backgroundColor: '#BDBDBD',
        marginTop: 12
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
    fullname: {
        fontSize: '18@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans'
    },
    typeOfAccount: {
        fontSize: '16@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans'
    },
    comment: {
        marginVertical: '6@msr'
    },
    date: {
        fontSize: '20@ms',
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
    description: {
        fontSize: '18@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans',
        marginTop: '8@msr'
    },
    commentDescription: {
        fontSize: '16@ms',
        fontFamily: 'NotoSans',
        marginTop: '6@msr'
    },
    readMoreButton: {
        marginVertical: '6@msr'
    },
    readMoreButtonText: {
        textAlign: 'center',
        fontSize: '18@ms',
        fontFamily: 'NotoSans',
        color: 'rgba(31, 31, 31, 0.5)',
        textDecorationLine: 'underline',
    },
    field: {
        width: '100%',
        borderBottomColor: 'rgba(31, 31, 31, 0.3)',
        borderBottomWidth: 1,
        paddingVertical: Platform.select({
            ios: '8@msr',
            android: '6@msr',
        })
    },
    fieldTitle: {
        fontSize: '16@msr',
        color: 'rgba(31, 31, 31, 0.7)',
        fontFamily: 'NotoSans'
    },
    fieldContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: Platform.select({
            ios: '12@msr',
            android: '4@msr'
        })
    },
    input: {
        fontSize: '18@ms',
        color: 'rgba(31, 31, 31)',
        fontFamily: 'NotoSans',
        alignSelf: 'flex-start',
        width: '90%'
    },
    messageContainer: {
        width: '100%',
        backgroundColor: '#FFF',
        paddingHorizontal: '24@msr'
    }
});

export default styles;