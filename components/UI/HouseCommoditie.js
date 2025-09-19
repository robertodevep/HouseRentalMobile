

 
 import { View, Text, FlatList, StyleSheet } from 'react-native';

 const Commoditie = ({ datas }) => { // Destructurer la prop "datas"
   //console.log("Données reçues:", datas);
   
   return (
     <FlatList 
       data={datas} // Utilise le tableau directement
       horizontal
       contentContainerStyle={styles.root}
       showsHorizontalScrollIndicator={false}
       keyExtractor={(item, index) => index.toString()} // Utiliser l'index comme clé
       renderItem={({ item }) => (
         <View style={styles.tagContainer}>
           <Text>{item.trim()}</Text>
         </View>
       )}
     />
   );
 };
 

 


 export default Commoditie;

 const styles = StyleSheet.create({
   
  root:{
    gap: 7,
    paddingHorizontal: 12
    
  },
  tagContainer:{
    padding: 10, 
    //backgroundColor: '#e0e0e0',
    backgroundColor: '#f4f4f4',
    borderRadius: 8,
   }
 });

 
/*import {View, Text, FlatList} from 'react-native'

 const commoditie = (datas) =>{
    console.log(datas)
    return <FlatList data={datas} 
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item, index) => index.trim().toLowerCase().toString()}
              renderItem={({item}) => (
              <View>
                <Text>{item.trim()}</Text>
              </View>
              )}/> 
 }

 export default commoditie;*/

