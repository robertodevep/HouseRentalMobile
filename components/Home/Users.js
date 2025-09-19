
import UserList from '@/assets/datas/datas-user.json';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import Useritem from './Useritem';

const Users = () =>{
    return(
            <View style={styles.apCont}>
              <Text style={styles.titles}>Nos Meilleurs Proprietaire</Text>

              <FlatList data={UserList}

              contentContainerStyle={styles.root}
              showsHorizontalScrollIndicator={false}
              horizontal
              keyExtractor={(item) => item.id}
              renderItem={(item) => <Useritem {...item}/>}

              />
           </View>
    );
};


const styles = StyleSheet.create({

    apCont:{
        marginLeft: 15,
        gap: 20,
        marginTop: 14
    },
    titles:{
        fontSize: 20,
    }

})

export default Users;