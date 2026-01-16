import { ScaledSheet } from 'react-native-size-matters';
import { Platform } from 'react-native';

const createStyles = (colors) => ScaledSheet.create({
    background: {
        backgroundColor: colors.background,
        flex: 1
    },
    container: {
        paddingHorizontal: 16,
        paddingBottom: 150
    },
    title: {
        fontSize: 24,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
        textAlign: 'center',
        marginTop: Platform.OS === 'android' && '36@msr'
    },
    searchBar: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    search: {
        flex: 1,
        backgroundColor: colors.card,
        flexDirection: 'row',
        alignItems: 'center',
        padding: '8@msr',
        paddingHorizontal: '12@msr',
        borderRadius: 100,
        paddingVertical: Platform.select({
            ios: '18@msr',
            android: '12@msr'
        }),
        paddingHorizontal: Platform.select({
            ios: '20@msr',
            android: '18@msr'
        }),
        height: '50@vs'
    },
    input: {
        fontSize: 14,
        fontFamily: 'Manpore',
        color: 'rgba(255, 255, 255, 0.5)`',
        marginLeft: 6
    },
    filterButton: {
        width: '50@vs',
        height: '50@vs',
        backgroundColor: colors.card,
        borderRadius: 1000,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8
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
        backgroundColor: colors.opacity,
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
        width: '48%',
        padding: 16,
        borderWidth: 1,
        borderColor: '#0F3DF3',
        borderRadius: 12
    },
    buttonText: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 1)',
        textAlign: 'center',
        textAlignVertical: 'center'
    }
});

export default createStyles;