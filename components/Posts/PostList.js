
    import { View, Text, StyleSheet } from "react-native";
    import PostListData from '@/assets/datas/datas-post';
    import Postitem from "./postitem";

    const PostList = () =>{

        return (
            <View style={styles.root}>
                <Text style={styles.title}>Dernières Publications</Text>


                {PostListData.map((post) =>(
                    <Postitem postData={post} key={post.id}/>
                ))}
            </View>
        )
    }

    export default PostList;

    const styles = StyleSheet.create({

        root:{
            marginHorizontal: 16,
            marginTop: 9,
            gap:10
        },
        title:{
            fontSize: 21
        }

    }
    );

