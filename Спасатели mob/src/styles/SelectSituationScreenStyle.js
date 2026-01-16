import { Platform } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFFF',
        alignItems: 'center'
    },
    container: {
        width: '100%',
        paddingHorizontal: '24@msr',
        marginTop: '56@msr'
    },
    title: {
        color: 'rgba(31, 31, 31, 0.7)',
        fontFamily: 'NotoSans',
        fontSize: '18@ms',
        marginVertical: Platform.select({
            ios: '16@msr',
            android: '12@msr'
        })
    },
    categoryContainer: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        marginVertical: '6@msr'
    },
    categoryIconContainer: {
        height: '70@vs',
        width: '70@vs',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 5,
        borderColor: 'rgba(250, 63, 63, 0.5)',
        backgroundColor: 'rgba(250, 63, 63, 1)',
        borderRadius: 16,
        resizeMode: 'cover'
    },
    categoryIcon: {
        width: '70%',
        height: '70%',
        resizeMode: 'contain'
    },
    categoryText: {
        fontSize: '18@ms',
        color: 'rgba(31, 31, 31, 1)',
        fontFamily: 'NotoSans',
        marginLeft: '12@msr'
    },
});

export default styles;