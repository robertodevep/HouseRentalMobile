import {Text, View, Image, TouchableOpacity, StyleSheet, ImageBackground} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign'; // icone de recherche
import imagesMappingUser from '../../assets/datas/imageMappingUser.js';
import sourceDonnees from '@/assets/datas/datas-appartement.json'

//const imageSource = imagesMapping[item.image]
const Useritem = ({item}) =>{
    
   //console.log(item.image)
    return(
        <TouchableOpacity style={styles.root}>
           
           <ImageBackground source={ imagesMappingUser[item.image]
            }
                style={styles.userImage}>
          </ImageBackground>
          <View style={styles.startContainer}>
           <AntDesign name="star" size={22} color="#ff9e81" />
           <AntDesign name="star" size={22} color="#ff9e81" />
           <AntDesign name="star" size={22} color="#ff9e81" />
           <AntDesign name="star" size={22} color="white" />
           <AntDesign name="star" size={22} color="white"/>
          </View>

          <View style={styles.tagTexts}>
            <Text style={styles.username}>{item.lastname} {item.firstname}</Text>
          </View>

          <View style={styles.bottombas}>
             <Text style={styles.tagTextBottombas}>+40</Text>
             <AntDesign name="arrowright" size={24} color="white" />
          </View>
        </TouchableOpacity>   
    );
};


const styles = StyleSheet.create({
    
    root:{
        backgroundColor: '#4e5ac8',
        width: 170,
        padding: 10,
        borderRadius: 10,
        margin: 8,  
        marginVertical: 1
    },
    userImage:{
        width: 65,
        height: 70,
       objectFit: 'cover',
       overflow: 'hidden',
       borderRadius: 15,
    },
    startContainer:{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        marginTop: 10,
    },
    username:{
        color: 'white',
        fontSize: 16,
    },
    tagTexts:{
        marginTop:12
    },
    bottombas:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
        
    },
    tagTextBottombas:{
        color: 'white',
        fontSize: 18
    }
})

export default Useritem;


/*import { Text, View, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import imagesMapping from '../../assets/datas/imagesMapping.js';
import sourceDonnees from '@/assets/datas/datas-appartement.json';

const Useritem = ({ item }) => {
    return (
        <TouchableOpacity style={styles.root}>
            <ImageBackground
                source={require('../../assets/images/kr.jpeg')}
                style={styles.imageBackground}
                resizeMode="cover"
            >
                <View style={styles.cont}>
                    <View style={styles.tag}>
                        <Text style={styles.tagText}>Enregistré Nouvellement</Text>
                        <Text style={styles.tagText}>{item.name}</Text>
                    </View>
                </View>
            </ImageBackground>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    root: {
        backgroundColor: '#4e5ac8',
        width: 170,
        padding: 10,
        borderRadius: 10,
        margin: 8,
    },
    cont: {
        flexDirection: 'row',
    },
    tag: {
        backgroundColor: '#4e5ac8',
        borderRadius: 20,
        padding: 5,
        opacity: 0.9,
    },
    tagText: {
        color: 'white',
    },
    imageBackground: {
        height: 200,
        marginHorizontal: 12,
        borderRadius: 30,
        overflow: 'hidden',
        padding: 17,
        marginTop: 20,
    },
});

export default Useritem;*/

