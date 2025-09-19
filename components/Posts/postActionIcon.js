
import {View, Text, StyleSheet} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';


 const postAction = ({label, iconName, iconColor}) =>{
    
    return (
        <View style={styles.tagIcon}>
            <AntDesign name={iconName} size={20} color={iconColor}/>
            <Text>{label}</Text>
        </View>
    );

 };
 
 export default postAction;

  const styles = StyleSheet.create({
    tagIcon:{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    }
    
  })