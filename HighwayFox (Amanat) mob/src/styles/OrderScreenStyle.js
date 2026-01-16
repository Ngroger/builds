import { ScaledSheet } from 'react-native-size-matters';

const styles = ScaledSheet.create({
    background: {
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF',
    },
    navbar: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        marginTop: 36,
        paddingHorizontal: '36@msr',
        zIndex: 100,
        justifyContent: 'center'
    },
    menuIconContainer: {
        position: 'absolute',
        left: '5%', // Отступ слева на 5% ширины родительского контейнера
    },
    title: {
        fontSize: '18@s',
        color: '#412300',
        textAlign: 'center',
    },
    filterButton: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        width: '50%'
    },
    filterText: {
        fontSize: 20,
        color: '#412300',
        marginLeft: 12,
        fontWeight: '300'
    },
    order: {
        width: '100%',
        backgroundColor: '#FFF',
        borderRadius: 24,
        backgroundColor: '#FFF',
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        shadowColor: "#C5C5C5",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.00,

        elevation: 6,
        marginBottom: 20
    },
    orderNavbar: {
        backgroundColor: '#DFDEE7',
        width: '100%',
        padding: 16,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 18
    },
    orderContainer: {
        padding: 12,
        paddingHorizontal: 18
    },
    orderDate: {
        fontSize: 18,
        color: '#412300',
        fontWeight: '600'
    },
    icon: {
        width: 40,
        height: 40,
        borderRadius: 100,
        backgroundColor: '#FF8800',
        justifyContent: 'center',
        alignItems: 'center'
    },
    addressContainer: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center'
    },
    address: {
        fontSize: 18,
        marginLeft: 10,
        color: '#412300',
        fontWeight: '400'
    },
    timeContainer: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        marginTop: 10
    },
    time: {
        fontSize: 18,
        marginLeft: 10,
        color: '#412300',
        fontWeight: '400'
    },
    categories: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        flexWrap: 'wrap',
    },
    category: {
        backgroundColor: '#FFF',
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 6,
        paddingHorizontal: 10,
        marginRight: 10, // Отступ между категориями
        marginTop: 10,
        borderWidth: 0.5,
        borderColor: '#E7E6ED',
        shadowColor: '#C5C5C5',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.18,
        shadowRadius: 1.0,
        elevation: 6,
    },
    additionalInfo: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        flexWrap: 'wrap',
    },
    categoryText: {
        color: '#412300',
        fontSize: 16
    },
    createOrderButton: {
        width: '100%',
        borderRadius: 28,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FF8800',
        marginTop: 10
    },
    buttonText: {
        color: '#FFF',
        fontSize: 20
    },
});

export default styles;