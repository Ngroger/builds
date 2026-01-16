import { ScaledSheet } from "react-native-size-matters";
import { Platform } from "react-native";

const createStyles = (colors) => ScaledSheet.create({
    container: {
        padding: 16,
        position: 'absolute',
        zIndex: 100,
        top: 0,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center'
    },
    search: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background,
        borderRadius: 1000,
        paddingVertical: Platform.select({
            ios: '18@msr',
            android: '12@msr'
        }),
        paddingHorizontal: Platform.select({
            ios: '20@msr',
            android: '18@msr'
        }),
        gap: 6,
        height: '50@vs'
    },
    input: {
        fontSize: 14,
        fontFamily: 'Manpore',
        color: colors.text
    },
    filterButton: {
        backgroundColor: colors.background,
        borderRadius: 1000,
        justifyContent: 'center',
        alignItems: 'center',
        aspectRatio: 1,
        marginLeft: 8,
        width: '50@vs',
        height: '50@vs',
    },
    searchResult: {
        width: '100%',
        paddingHorizontal: 12,
        backgroundColor: colors.opacity,
        marginTop: 12,
        borderRadius: 12,
        padding: 12
    },
    searchTitle: {
        fontSize: 20,
        color: colors.thinText,
        fontFamily: 'Manpore',
        marginLeft: 6
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex'
    }
});

export default createStyles;