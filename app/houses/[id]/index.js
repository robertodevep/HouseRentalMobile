
import {View, Text, SafeAreaView, StyleSheet, ScrollView, ImageBackground, TouchableOpacity, Pressable, Link} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router'; // pour la recuperation de l'ID
import houseList from '@/assets/datas/datas-appartement.json';
//import imagesMapping from '../../assets/datas/imagesMapping.js';
import imagesMapping from '../../../assets/datas/imagesMapping';
import HouseCommoditie from '@/components/UI/HouseCommoditie';
import{ AntDesign, EvilIcons} from '@expo/vector-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
 //import EvilIcons from '@expo/vector-icons/EvilIcons';
 
 

const page = () =>{

    const { id } = useLocalSearchParams(); // C’est un hook d’expo-router qui renvoie un objet contenant les paramètres de la route courante
    const house = houseList.find((houseItem) => houseItem.id === parseInt(id));

     if(!house){
        return;
     };

    


     const goBack = () =>{
        if(router.canGoBack){
            router.back();
        };
     };

     const HousePaiement = () =>{
        router.navigate({
            pathname: "houses/housePaiement"
        })
     }


    //onsole.log(house);
    return <SafeAreaView style={styles.root}>
        <ScrollView showsVerticalScrollIndicator={false}>
            <ImageBackground source={imagesMapping[house.image]} resizeMode="cover" style={styles.mainImage}>
                <TouchableOpacity style={styles.rounderBouton} onPress={goBack}> 
                   <AntDesign name="arrowleft" size={24} color="white" />
                </TouchableOpacity>
            </ImageBackground>

            <View style={styles.p15}>
                <Text style={styles.houseName}>{house.name}</Text>
                <View style={[styles.rowCenter, styles.mt10]}>
                    <EvilIcons name="location" size={24} color="black" />
                    <Text style={styles.location}>{house.location_city}-{house.location_adresse}</Text>
                </View>

                <View style={[styles.rowCenterPrice, styles.mt18]}>
                    <Text style={styles.amount}>300000F</Text>
                    <View style={styles.tagContainer}>
                        <Text style={styles.tagText}>5.0</Text>
                        <AntDesign name="star" size={24} color="#ff9e81" />
                        
                    </View>
                </View>
            </View>
            
            <View style={styles.mt10}>
               <HouseCommoditie datas={house.commodities}/>
            </View>

            <View style={styles.p15}>
                <Text style={styles.longText}>{house.longText}</Text>
                <Pressable style={styles.locationBouton} onPress={HousePaiement}>
                   <FontAwesome6 name="money-check" size={24} color="white" />
                   <Text style={styles.locationText}>Louer cette maison</Text>
                </Pressable>
            </View>
        </ScrollView>
    </SafeAreaView>
}; 

export default page;

const styles = StyleSheet.create({
    root:{
        flex: 1,
    },
    mainImage:{
        aspectRatio: 4/3,
        padding: 30,
    },
    rounderBouton:{
        width: 50,
        height: 50,
        backgroundColor: '#4e5ac8',
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        
    },
    houseName:{
        fontSize: 20,
        fontWeight: "400"
    },
    p15:{
        padding: 15,
        
    },
    location:{
        fontSize: 16,
        color: 'gray',
    },
    rowCenter:{
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: -7,
    },
    mt10:{
        marginTop: 10,
    },
    mt15:{
        marginTop: 10,
    },
    rowCenterPrice:{
        flexDirection: 'row',
        justifyContent: 'space-between', 
    },
    amount:{
        fontSize: 18,
        fontWeight: '300',
    },
    tagContainer:{
        flexDirection: 'row',
        gap: 5,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 5,
        backgroundColor: '#f4f4f4',
        paddingHorizontal: 15,
        paddingVertical: 5,
        borderRadius: 10
    },
    tagText:{
        fontSize: 16,
        color: 'black',
    },
    mt18:{
        marginTop: 20,
    },
    longText:{
        fontSize: 15,
        textAlign: 'justify',
        lineHeight: 20
    },
    locationBouton:{
        marginTop: 30,
        marginBottom: 30,
        backgroundColor: '#4e5ac8',
        padding: 10,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: 'center',
        gap: 13,
        borderRadius: 15
    },
    locationText:{
        color: 'white',
        fontSize: 17,
    }
})