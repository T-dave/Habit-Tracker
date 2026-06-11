import Button from "@/components/button";
import Task from "@/components/task";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { addDone, deleteDone, deleteTask, getDone, getTasks, TaskProps } from "@/data/init";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home(){
  const [ taskData, setTaskData ] = useState<TaskProps[]>([]);
  const [ concluded, setConcluded ] = useState<number[]>([]);
  useEffect(()=>{
    const load = async()=>{
      const storedTasks = await getTasks();
      const doneData = await getDone();
      setTaskData(storedTasks);
      setConcluded(doneData);
    }
    load()
  },[taskData, concluded])
  const handleTask = (task:number)=>{
    if(readyDelete){
      console.log("Switch to edit mode")
    }else if(concluded.includes(task)){
      deleteDone(task);
    }else{
      addDone(task);
    }
  }
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [ readyDelete, setReadyDelete ] = useState(false);
  const handleLayout = (event: { nativeEvent: { layout: { width: any; height: any; }; }; }) => {
    const { width, height } = event.nativeEvent.layout;
    setDimensions({ width, height });
  };
  const width = dimensions.width * ( concluded.length/taskData.length );
  const backgroundColor = concluded.length===taskData.length ? "#00FF0030" : "#7B61FF30";
  const handleDelete = (id:number)=>{
     Alert.alert(
    'Delete Task',
    'Are you sure you want to delete this task?',
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTask(id);
          if(concluded.includes(id)){
            let index = concluded.indexOf(id);
            let tempData = [...concluded];
            tempData.splice(index, 1);
            setConcluded(tempData)
          }
          setReadyDelete(false);
          console.log('Task deleted');
        },
      },
    ]
  );
  }


  return(
    <SafeAreaView style={{backgroundColor:'#FFF', flex:1}}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={{padding:20}}>
        <ThemedText style={{fontSize:24, lineHeight:30}}>Good Morning</ThemedText>
        <ThemedText style={{fontWeight:400, color:"#898989"}}>Let's build some consistency today.</ThemedText>
        <View style={styles.dailyView} onLayout={handleLayout}>
          <View style={[styles.progress, {width, height:dimensions.height, backgroundColor}]}/>
          <View style={styles.dailyTop}>
            <ThemedText style={{color:Colors.primary, fontWeight:600, fontSize:20}}>Today</ThemedText>
            <ThemedText style={{color:"#898989", fontSize:12}} >May 20, 2025</ThemedText>
          </View>
          <View style={{paddingVertical:5}}>
            <ThemedText>{concluded.length}/{taskData.length} Habits completed</ThemedText>
            <ThemedText style={{fontSize:14, color:"#898989"}}>
              {concluded.length === 0 ? "Put in the work!" : concluded.length === taskData.length-1 ? "Almost there!" : concluded.length === taskData.length ? "Great Job!" : "Keep going!"}
            </ThemedText>
          </View>
        </View>
        <View>
          <View style={[styles.dailyTop, {marginTop:20}]}>
            <ThemedText>Your Habits</ThemedText>
            <TouchableOpacity onPress={()=>setReadyDelete(!readyDelete)} style={{paddingVertical:10}}>
              <ThemedText style={{color:readyDelete?Colors.primary:'red', fontSize:14}}>{readyDelete?"Edit": "Delete"}</ThemedText>
            </TouchableOpacity>
          </View>
          {
            taskData ?
            taskData.map(({task, detail, id}:TaskProps, index:number)=>(
              <Task 
                task={task} 
                detail={detail} 
                onPress={()=>handleTask(id)} 
                clicked={concluded.includes(id)} 
                key={index} 
                handleDelete={()=>handleDelete(id)}
                readyDelete={readyDelete}
                />
            ))
            :
            <ActivityIndicator size={60}/>
          }
        </View>
      </View>
      <Button onPress={()=>router.navigate('/add')}>
        + Add Habit
      </Button>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:{
    flexGrow:1,
    justifyContent:'space-between',
    
  },
  dailyView:{
    borderWidth:1,
    borderColor:'#45454520',
    borderRadius:12,
    padding:10,
    marginVertical:10
  },
  dailyTop:{
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
  },
  progress:{
    position:'absolute',
    borderRadius:12
  }
});