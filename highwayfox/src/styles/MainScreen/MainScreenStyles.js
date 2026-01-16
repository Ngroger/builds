import { ScaledSheet } from "react-native-size-matters";

const styles = ScaledSheet.create({
    navbar: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingVertical: '36@msr',
        paddingHorizontal: '36@msr',
        position: 'absolute',
        zIndex: 100,
        justifyContent: 'center',
    },
    menuIconContainer: {
        position: 'absolute',
        left: '5%',
    },
    title: {
        fontSize: '18@s',
        color: '#412300',
        textAlign: 'center',
    },
    bottomMenu: {
        bottom: 0,
        position: 'absolute',
        zIndex: 100,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        backgroundColor: '#FFF',
        paddingHorizontal: '24@msr',
        paddingVertical: '28@msr',
        width: '100%'
    },
    locationContainer: {
        marginTop: '10@msr',
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    location: {
        flexDirection: 'row',
        display: 'flex',
        alignItems: 'center',
    },
    address: {
        color: '#412300',
        fontSize: '18@s',
        marginLeft: '20@msr',
        width: '200@s'
    },
    createOrderButton: {
        width: '100%',
        borderRadius: 24,
        padding: '20@msr',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FF8800',
        marginTop: '20@msr'
    },
    buttonText: {
        color: '#FFF',
        fontSize: '20@s'
    },
    uncorrectData: {
        textAlign: 'center',
        fontSize: '18@s',
        marginTop: '10@msr',
        textDecorationLine: 'underline',
        color: '#412300'
    },
    timeContainer: {
        width: '100%',
        padding: '10@msr',
        justifyContent: 'center',
        alignItems: 'center'
    },
    titleLoad: {
        fontSize: '20@s',
        color: '#412300',
        fontWeight: '500'
    },
    timeDate: {
        fontSize: '16@s',
        color: '#412300',
        marginLeft: '6@msr'
    },
    addressContainer: {
        width: '100%',
        padding: '16@msr',
        backgroundColor: '#FFF',
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2, },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        marginTop: '10@msr'
    }
});


export default styles;