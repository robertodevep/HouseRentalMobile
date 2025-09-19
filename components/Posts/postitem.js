
import {View, Text, StyleSheet, Pressable, Alert, Image, ImageBackground} from 'react-native';
import imagesMappingUser from '../../assets/datas/imageMappingUser.js';
import PostListData from '@/assets/datas/datas-post';
import AntDesign from '@expo/vector-icons/AntDesign';
import PostAction from './postActionIcon.js';



 const Postitem = ({postData}) =>{
  //console.log(postData.post)
   // {postData},
   //console.log(PostListData)
  const auclick = ()=>{
    Alert.alert("vous avez cliquer sur le post");
  }
    return(
        <Pressable onPress={auclick} style={styles.root}>
            <View style={styles.blockParent}>
                <View style={styles.headers}>
                    <ImageBackground source={ imagesMappingUser[postData.image]}
                     style={styles.userImage}>   
                    </ImageBackground>
                    <View>
                       <Text style={styles.userName}>{postData.userName}</Text>
                       <Text style={styles.postDate}>Il y'a 3 min</Text>
                    </View>
                </View>

                {postData.postPicture && (
                     <Image source={{
                        uri: postData.postPicture,
                     }}
                      style={styles.postImage}
                     />
                )}
                
                <View style={styles.PostContainer}>
                    <Text style={styles.postext}>{postData.post}</Text>

                    <View style={styles.postActionContainer}>
                        <PostAction iconName="heart" label='40 réactions' iconColor={"#ff9e81"}/>
                        <PostAction iconName="wechat" label="25 commentaires" iconColor="gray"/>
                    </View>
                </View>

            </View>
        </Pressable>
    );
 };

 export default Postitem;

 const styles = StyleSheet.create({
    root: {
      backgroundColor: 'white',
      borderRadius: 10,
      //margin: 10, // Ajoutez des marges
      //padding: 15, // Ajoutez du padding
      shadowColor: 'black',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.3, // Réduisez l'opacité (0.3 au lieu de 3.0)
      shadowRadius: 6,
      elevation: 15, // Réduisez l'élévation (5 au lieu de 14)
      marginBottom: 10,
    },
    userImage:{
        width: 50,
        height: 50,
        objectFit: 'cover',
        overflow: 'hidden',
        borderRadius: 100,
        marginHorizontal: 5,
        marginVertical: 3   

    },
    headers:{
        flexDirection: 'row',
        gap: 10,
        padding: 10,
    },
    userName:{
        fontWeight: 'bold',
        fontSize: 17,
    },
    postDate:{
        fontSize: 12,
    },
    postImage:{
        //width: '100%',
       // height: 200,
       aspectRatio: 5 / 3,
    },
    PostContainer:{
        padding: 15,
    },
    postext:{
        lineHeight: 20
    },
    postActionContainer:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderTopColor: '#f2f2f2',
        borderTopWidth: 1,
        marginTop: 10,
        marginBottom: 10,
        paddingTop: 10,
    }
    /*blockParent:{
        flexDirection: "column"
    },
    blockImage:{
        flexDirection: 'row'
    },
    tagText:{
        marginTop: 8,
        fontSize: 13,
        fontWeight: 'bold'
    },
    tagMin:{
        fontWeight: 'normal '
    },
    viewTextPost:{
        marginHorizontal: 22,
       
    },
    tagTextPost:{
       marginVertical: 20,
       //marginBottom: 70,
    },
    blockParentCoeur:{
        marginHorizontal: 15,
        flexDirection: 'row',
        //justifyContent: 'space-between',
    },
    totaLike:{
        marginRight: 96,
        marginHorizontal: 4,
        marginBottom: 20
    }*/
  });

 
/*
import {View, Text, StyleSheet, Pressable, Alert, Image, ImageBackground} from 'react-native';
import imagesMappingUser from '../../assets/datas/imageMappingUser.js';
import PostListData from '@/assets/datas/datas-post';
import AntDesign from '@expo/vector-icons/AntDesign';



 const Postitem = ({postData}) =>{
  //console.log(postData.post)
   // {postData},
   //console.log(PostListData)
  const auclick = ()=>{
    Alert.alert("vous avez cliquer sur le post");
  }
    return(
        <Pressable onPress={auclick} style={styles.root}>
            <View style={styles.blockParent}>
                <View style={styles.blockImage}>
                    <ImageBackground source={ imagesMappingUser[postData.image]}
                     style={styles.userImage}>   
                    </ImageBackground>
                     <Text style={styles.tagText}>{postData.userName} {"\n"}
                       <Text style={styles.tagMin}>Il ya 15 min</Text>
                     </Text>
                </View>

                <View style={styles.viewTextPost}>
                    <Text style={styles.tagTextPost}>{postData.post}</Text>
                </View>

                <View style={styles.blockParentCoeur}>
                    <AntDesign name="heart" size={24} color="orange"/>

                    <Text style={styles.totaLike}>{postData.totalLike} réactions</Text>
                    <Text style={styles.totalComment}>{postData.totalComment} comments</Text>
                </View>

            </View>
        </Pressable>
    );
 };

 export default Postitem;

 const styles = StyleSheet.create({
    root: {
      backgroundColor: 'white',
      borderRadius: 10,
      //margin: 10, // Ajoutez des marges
      //padding: 15, // Ajoutez du padding
      shadowColor: 'black',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.3, // Réduisez l'opacité (0.3 au lieu de 3.0)
      shadowRadius: 6,
      elevation: 5, // Réduisez l'élévation (5 au lieu de 14)
      marginBottom: 10,
    },
    userImage:{
        width: 50,
        height: 50,
        objectFit: 'cover',
        overflow: 'hidden',
        borderRadius: 100,
        marginHorizontal: 5,
        marginVertical: 3   

    },
    blockParent:{
        flexDirection: "column"
    },
    blockImage:{
        flexDirection: 'row'
    },
    tagText:{
        marginTop: 8,
        fontSize: 13,
        fontWeight: 'bold'
    },
    tagMin:{
        fontWeight: 'normal '
    },
    viewTextPost:{
        marginHorizontal: 22,
       
    },
    tagTextPost:{
       marginVertical: 20,
       //marginBottom: 70,
    },
    blockParentCoeur:{
        marginHorizontal: 15,
        flexDirection: 'row',
        //justifyContent: 'space-between',
    },
    totaLike:{
        marginRight: 96,
        marginHorizontal: 4,
        marginBottom: 20
    }
  });
*/


 