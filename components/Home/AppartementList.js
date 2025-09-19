
import {View, Text, StyleSheet, FlatList, ImageBackground} from 'react-native';
import sourceDonnees from '@/assets/datas/datas-appartement.json'
import Appartementitem from './Appartementitem.js' // appel du composant

const page = () =>{
    return  <FlatList data= {sourceDonnees}
                 contentContainerStyle={styles.flatlistContainer} // expace entre les elements
                 horizontal // plece les element horizontal
                 showsHorizontalScrollIndicator={false}
                renderItem={({item}) =>(
                      <Appartementitem {...item}/>
                )}
                keyExtractor={(item) => item.id.toString()}
            />
}

const styles = StyleSheet.create({
    flatlistContainer:{
        gap: 10, 
        marginLeft: 3,
        paddingRigth: 20
    }
})





export default page;

