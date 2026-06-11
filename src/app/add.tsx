import { SafeAreaView } from "react-native-safe-area-context";
import { Keyboard, KeyboardAvoidingView, ScrollView, StyleSheet, TextInput, TouchableOpacity, TouchableWithoutFeedback, View,  } from "react-native";
import { ThemedText } from "@/components/themed-text";
import Button from "@/components/button";
import { router } from "expo-router";
import { useState } from "react";
import { addTask } from "@/data/init";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function Add(){
  const [ task, setTask ] = useState("");
  const [ detail, setDetail ] = useState("");
  const handleSave = async()=>{
    addTask(task, detail);
  }
  return(
    <SafeAreaView style={{backgroundColor:'#FFF', flex:1}}>
      <KeyboardAvoidingView style={{flex:1}}>
      <TouchableWithoutFeedback onPress={()=>Keyboard.dismiss()}>
        <View style={styles.container}>
        <View style={{flex:1}}>
          <View style={styles.top}>
            <TouchableOpacity onPress={()=>router.back()} style={{zIndex:2}}>
              <Ionicons name="chevron-back" size={30} style={{padding:15}}/>
            </TouchableOpacity>
            <ThemedText style={styles.topText}>Add Habit</ThemedText>
            <View/>
          </View>
          <View style={styles.labelViews}>
            <View style={styles.labelInput}>
              <ThemedText>Habit Name</ThemedText>
              <TextInput style={styles.input} placeholder="Enter habit" value={task} onChangeText={(text)=>setTask(text)}/>
            </View>
            <View style={styles.labelInput}>
              <View style={{flexDirection:'row'}}>
                <ThemedText>Description</ThemedText>
                <ThemedText style={{color:"#898989"}}>(optional)</ThemedText>
              </View>
              <TextInput style={styles.input} placeholder="Describe your habit" value={detail} onChangeText={(text)=>setDetail(text)}/>
            </View>
            {/* <View style={styles.labelInput}>
              <ThemedText>Habit Name</ThemedText>
              <TextInput style={styles.input}/>
            </View> */}
          </View>
        </View>
        <Button onPress={handleSave} disabled={task.length === 0 || detail.length === 0}>
          Save Habit
        </Button>
        </View>
      </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'space-between',
  },
  top:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
  },
  input:{
    minHeight:40,
    borderWidth:1,
    borderColor:'#45454550',
    borderRadius:8,
    marginTop:5,
    padding:8,
    fontSize:16
  },
  labelInput:{
    marginVertical:10
  },
  labelViews:{
    flex:1,
    padding:20,
  },
  topText:{
    fontSize:24, 
    fontWeight:600, 
    textAlign:'center',
    position:'absolute',
    alignSelf:'center',
    width:'100%'
  }
});