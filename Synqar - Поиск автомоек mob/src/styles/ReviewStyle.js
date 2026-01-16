import { StyleSheet } from "react-native";

const createStyles = (colors) => StyleSheet.create({
    review: {
        borderWidth: 1,
        borderColor: colors.thinText,
        borderRadius: 12,
        padding: 12,
        marginVertical: 8
    },
    reviewHeader: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between'
    },
    reviewImage: {
        width: 35,
        height: 35,
        backgroundColor: '#BDBDBD',
        borderRadius: 8
    },
    fullname: {
        fontSize: 16,
        color: colors.text,
        fontFamily: 'Manpore',
    },
    date: {
        fontSize: 14,
        color: colors.thinText,
        fontFamily: 'Manpore',
    },
    reviewDescription: {
        marginTop: 8,
        color: colors.text, 
        fontFamily: 'Manpore',
        fontSize: 16
    },
    rate: {
        fontSize: 24,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
        marginLeft: 6,
        marginTop: -4
    }
});

export default createStyles;