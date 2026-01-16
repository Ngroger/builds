import { StyleSheet } from 'react-native';

const createStyles = (colors) => StyleSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.background,
    },
    header: {
        width: '100%',
        position: 'absolute',
        zIndex: 100,
        top: 0,
        padding: 18,
        paddingTop: 24,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        backgroundColor: 'rgba(16, 16, 16, 0.9)',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        display: 'flex'
    },
    buttonHeader: {
        width: 50,
        height: 50,
        borderRadius: 100,
        backgroundColor: 'rgba(255, 255, 255, 1)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        fontSize: 20,
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore'
    },
    imageContainer: {
        width: '100%',
        height: 370
    },
    image: {
        flex: 1,
        width: '100%',
        height: '100%'
    },
    container: {
        position: 'absolute',
        zIndex: 100,
        bottom: 0,
        width: '100%',
        height: '58%',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        backgroundColor: colors.background
    },
    containerHeader: {
        borderWidth: 1,
        borderRadius: 12,
        borderColor: colors.thinText
    },
    washTitle: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'Manpore'
    },
    address: {
        fontSize: 16,
        color: colors.text,
        fontFamily: 'ManporeLight',
        marginLeft: 6
    },
    rate: {
        fontSize: 24,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
        marginLeft: 6
    },
    totalComments: {
        fontSize: 20,
        color: colors.thinText,
        fontFamily: 'Manpore',
    },
    price: {
        fontFamily: 'Manpore',
        fontSize: 20,
        color: colors.text
    },
    priceContainer: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'flex-center',
    },
    check: {
        marginLeft: 12,
        fontFamily: 'ManporeLight',
        fontSize: 18,
        color: colors.text
    },
    buttonLink: {
        width: 35,
        height: 35,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(61, 61, 61, 1)'
    },
    infoTitle: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'Manpore'
    },
    infoText: {
        fontSize: 16,
        color: colors.text,
        fontFamily: 'ManporeLight'
    },
    service: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        justifyContent: 'space-between',
        marginVertical: 4
    },
    serviceTitle: {
        fontSize: 16,
        color: colors.text,
        fontFamily: 'ManporeLight',
        width: '50%'
    },
    servicePrice: {
        fontSize: 16,
        color: colors.text,
        fontFamily: 'ManporeLight'
    },
    map: {
        width: '100%',
        height: 200,
        borderRadius: 24,
        marginVertical: 6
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
    },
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
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore',
    },
    date: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.5)',
        fontFamily: 'Manpore',
    },
    reviewDescription: {
        marginTop: 8,
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore',
        fontSize: 16
    },
    button: {
        width: '100%',
        padding: 16,
        backgroundColor: '#0F3DF3',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100
    },
    buttonText: {
        color: 'rgba(255, 255, 255, 1)',
        fontFamily: 'Manpore',
        fontSize: 20
    },
    wrapper: {

    },
    slide: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#9DD6EB'
    },
    text: {
        color: '#fff',
        fontSize: 30,
        fontWeight: 'bold'
    },
    sliderCounter: {
        padding: 6,
        paddingHorizontal: 12,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        backgroundColor: 'rgba(16, 16, 16, 0.5)',
        zIndex: 10,
        bottom: 36,
        right: 12
    },
    sliderCount: {
        fontSize: 18,
        color: '#FFF',
        fontFamily: 'Manpore'
    }
});

export default createStyles;