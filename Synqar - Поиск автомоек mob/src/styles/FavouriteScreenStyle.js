import { ScaledSheet } from 'react-native-size-matters';
import { Platform } from 'react-native';

const createStyles = (colors) => ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    container: {
        paddingHorizontal: 16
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
        marginTop: 12
    },
    search: {
        width: '82%',
        backgroundColor: colors.card,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 1000
    },
    input: {
        fontSize: 14,
        fontFamily: 'Manpore',
        color: 'rgba(255, 255, 255, 0.5)',
        marginLeft: 6
    },
    filterButton: {
        width: 50,
        height: 50,
        backgroundColor: colors.card,
        borderRadius: 1000,
        justifyContent: 'center',
        alignItems: 'center'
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