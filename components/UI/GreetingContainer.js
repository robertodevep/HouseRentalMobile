
import AntDesign from '@expo/vector-icons/AntDesign'; // icone de recherche
import {View, Text, StyleSheet, FlatList, ImageBackground} from 'react-native';

const GreetingContaigner = () =>{
    return <View style={styles.greetingContainer}>
    <Text style={styles.greetinText}>Découvrir</Text> 
    <AntDesign name="search1" size={25} color="black" />
</View>
}

export default GreetingContaigner;

const styles = StyleSheet.create({
    greetingContainer:{
        flexDirection: 'row',
        //backgroundColor: 'red',
        marginTop: 50,
        justifyContent: 'space-between',
        marginHorizontal: 15,
        alignItems: 'center',
        marginBottom: 13
    },
    greetinText:{
        fontSize: 20,
        fontWeight: 'semibold'
    },
})