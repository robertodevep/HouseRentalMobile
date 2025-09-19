
 
import {View, Text, StyleSheet, FlatList, ImageBackground, TouchableOpacity, Alert} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign'; // icone de recherche
import imagesMapping from '../../assets/datas/imagesMapping.js';
import {router} from 'expo-router';

const Appartementitem = (item) =>{
    
    const handlerTouchImage = () =>{
        router.navigate({  // pour aller vers une nouvelle page engardant l'historique.on peut aussi use navigate
            pathname: "/houses/[id]", // indique que la route est dynamique
            params: {id:item.id}
        });
        //Alert.alert(item.id.toString());
    };


    return <TouchableOpacity style={styles.imageBlock} onPress={handlerTouchImage}>
    <ImageBackground source={imagesMapping[item.image]}
        style={styles.imageBackground}
        resizeMode="cover"
    >
      <View style={styles.cont}>
        <View style={styles.tag}>
            <Text style={styles.tagText}>Enregistrer Nouvellement</Text>
        </View>
      </View>
    </ImageBackground>

    <View style={styles.block}>
       <View style={styles.rowBetween}>
        <Text style={styles.houseLocation}>{item.location_city}</Text>
        <View style={styles.tagContainer}> 
            <Text style={styles.tagNoText}>5.0</Text>

            <AntDesign name="star" size={24} color="#ff9e81" />
        </View>
       </View>

       <View style={[styles.rowBetween, styles.mtn]}>
        <Text style={styles.monthPrice}>{item.month_price}F/Mois</Text>

        <View style={styles.tagContainer}> 
            <Text style={styles.tagNoText}>3 visites</Text>

            <AntDesign name="user" size={24} color="#ff9e81" />
        </View>
       </View>

       
    </View>
</TouchableOpacity>
}

styles = StyleSheet.create({

    imageBlock:{
        width: 320,
        gap: 10,
    },
    cont:{
        flexDirection: 'row',
       
    },
    tag:{
       /*marginHorizontal: 30,
       marginTop: 20,*/
       backgroundColor: '#4e5ac8',
       borderRadius: 20,
       padding: 5,
       opacity: 0.9,
       
    },
    tagText:{
       color: 'white',
       //padding: 2
    },
    imageBackground:{
        height: 200,
        //width: 300,
        //aspectRatio: 4 / 3,
    marginHorizontal: 12,
       borderRadius: 30,
       overflow: 'hidden',
       padding: 17,
        marginTop: 20
    },
    /*block:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 15,
        marginHorizontal: 12

    },*/
    tagContainer:{
        backgroundColor: "#f4f4f4",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        borderRadius: 5,
        padding: 5,
    },
    houseLocation:{
        fontSize: 22,
        marginHorizontal: 14
    },
    monthPrice:{
        fontSize: 17,
        color: 'grey',
        marginHorizontal: 14
    },
    rowBetween:{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        

    },
    tagNoText:{
        color: 'black',
        fontSize: 17,
        //fontWeight: 'bold',

    },
    mtn:{
        marginTop: 10
    },
})

export default Appartementitem;