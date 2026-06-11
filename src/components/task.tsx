import { StyleSheet, TouchableOpacity, TouchableOpacityProps, View } from "react-native";
import { ThemedText } from "./themed-text";
import { Colors } from "@/constants/theme";
import Ionicons from '@expo/vector-icons/Ionicons';

interface TaskProps extends TouchableOpacityProps{
    task: string;
    detail: string;
    clicked: boolean;
    handleDelete: ()=>void;
    readyDelete: boolean
}
export default function Task({detail, task, clicked, onPress, handleDelete, readyDelete}: TaskProps){
    return(
        <TouchableOpacity onPress={onPress} style={styles.container}>
            <View>
                <View>
                    <ThemedText>{task}</ThemedText>
                    <ThemedText style={{color:"#898989", fontSize:14}}>{detail}</ThemedText>
                </View>
            </View>
            {
                readyDelete ?
                <TouchableOpacity onPress={handleDelete}>
                    <Ionicons size={22} name='trash' color='red'/>
                </TouchableOpacity>
                :
                <View style={[styles.circle, {backgroundColor:clicked? Colors.primary : "#FFF", borderColor:clicked? Colors.primary : "#898989"}]}>
                {
                    clicked &&
                    <ThemedText style={{color:"#FFF", fontSize:14}}>✓</ThemedText>
                }
            </View>
            }

        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
    circle:{
        width:25,
        height:25,
        borderRadius:100,
        alignItems:'center',
        justifyContent:'center',
        borderWidth:1,
    },
    container:{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        borderWidth:1,
        borderColor:"#89898940",
        padding:10,
        paddingHorizontal:20,
        borderRadius:12,
        marginVertical:10
    }
});