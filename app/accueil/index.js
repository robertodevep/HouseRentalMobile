import {View, Text, StyleSheet, FlatList, ScrollView} from 'react-native';
import sourceDonnees from '@/assets/datas/datas-appartement.json'
import AppartementList from "@/components/Home/AppartementList";
import GreetingContainer from '../../components/UI/GreetingContainer.js';
import Users from '../../components/Home/Users.js';
import { LogBox } from 'react-native';
import PostList from '../../components/Posts/PostList.js';

const Page = () =>{
    //console.log(sourceDonnees);
    // Dans votre App.js ou point d'entrée

    // Ignorer spécifiquement ce warning
   LogBox.ignoreLogs(['Invalid prop `style` supplied to `React.Fragment`']);
    return (
        
        <ScrollView style={styles.appContainer} showsVerticalScrollIndicator={false}>
            <GreetingContainer/>
           <View>
                <AppartementList />  
                <Users />
                <PostList />
           </View>

        </ScrollView>  
    );
};

const styles = StyleSheet.create({
    
    appContainer:{
        flex: 1
    },
    tagTexts:{
        marginHorizontal: 15,
        marginBottom: 15, // Réduit pour rapprocher le titre
    },
    tagTextD:{
        fontSize: 20,
        fontWeight: 'bold' // Correction: 'bold' au lieu de 14
    },
    flatl:{
        backgroundColor: 'green',
        borderRadius: 15,
        overflow: 'hidden',
        marginHorizontal: 10,
        height: 220, // Hauteur fixe
        marginBottom: 200,
        width: 160
    },
    flatListInner: {
        flex: 1, // Prend toute la hauteur du conteneur
    },
    // Ajoutez un style pour conptParent si nécessaire
    conptParent: {
        flex: 1,
    },
    /*conptEnf: {
        flex: 1,
    }*/
})

export default Page;