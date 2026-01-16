import { StyleSheet } from "react-native";

const createStyles = (colors) => StyleSheet.create({
    backgroundContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    background: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        zIndex: 1
    },
    goBack: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        zIndex: 2,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Изменен для визуализации
    },
    container: {
        position: 'absolute',
        backgroundColor: colors.opacity,
        zIndex: 3, // Изменен для гарантированного отображения
        bottom: 0,
        width: '100%',
        borderTopLeftRadius: 36,
        borderTopRightRadius: 36,
        padding: 12,
        pointerEvents: 'auto'
    },
    containerHeader: {
        flexDirection: 'row',
        display: 'flex',
        width: '100%',
        justifyContent: 'space-between',
        minHeight: 101,
        pointerEvents: 'auto'
    },
    image: {
        height: '100%',
        width: 132,
        borderRadius: 16
    },
    title: {
        fontSize: 20,
        color: colors.text,
        fontFamily: 'ManporeSemibold',
        alignSelf: 'flex-start',
    },
    address: {
        fontSize: 18,
        color: colors.text,
        fontFamily: 'Manpore',
        marginVertical: 2,
        width: '80%',
    },
    timeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        alignSelf: 'flex-start'
    },
    time: {
        fontSize: 16,
        color: colors.text,
        opacity: 0.5,
        fontFamily: 'Manpore'
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 100,
        backgroundColor: '#3AFF71',
        marginLeft: 4
    },
    starsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        alignSelf: 'flex-start'
    },
    totalReviews: {
        fontSize: 16,
        color: '#FFF',
        opacity: 0.5,
        fontFamily: "Manpore",
        marginLeft: 4
    },
    button: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#0F3DF3',
        marginTop: 12,
        borderRadius: 100
    },
    buttonText: {
        color: '#FFF',
        fontFamily: "Manpore",
        fontSize: 20
    },
    moveButton: {
        width: 32,
        height: 5,
        borderRadius: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.5)'
    },
    headers: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center'
    },
    hideButton: {
        width: 48,
        height: 16,
        padding: 0,
        borderRadius: 100,
        backgroundColor: '#0F3DF3',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    }
});

export default createStyles;
