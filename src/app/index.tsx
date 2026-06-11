import Button from "@/components/button";
import Task from "@/components/task";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home(){
  const [ tasks, setTasks ] = useState([
    {
      id: 1,
      task:"Drink Water",
      detail: "8 glasses a day"
    },
    {
      id: 2,
      task:"Exercise",
      detail: "30 Minutes"
    },
    {
      id: 3,
      task:"Read a book",
      detail: "20 Minutes"
    }
  ]);
  const [ concluded, setConcluded ] = useState<number[]>([]);
  const handleTask = (task:number)=>{
    if(concluded.includes(task)){
      let index = concluded.indexOf(task);
      let tempData = [...concluded];
      tempData.splice(index, 1);
      setConcluded(tempData)
    }else{
      setConcluded([...concluded, task]);
    }
  }
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const handleLayout = (event: { nativeEvent: { layout: { width: any; height: any; }; }; }) => {
    const { width, height } = event.nativeEvent.layout;
    setDimensions({ width, height });
  };
  const width = dimensions.width * ( concluded.length/tasks.length )
  return(
    <SafeAreaView style={styles.container}>
      <View style={{padding:20}}>
        <ThemedText style={{fontSize:24, lineHeight:30}}>Good Morning</ThemedText>
        <ThemedText style={{fontWeight:400, color:"#898989"}}>Let's build some consistency today.</ThemedText>
        <View style={styles.dailyView} onLayout={handleLayout}>
          <View style={[styles.progress, {width, height:dimensions.height}]}/>
          <View style={styles.dailyTop}>
            <ThemedText style={{color:Colors.primary, fontWeight:600, fontSize:20}}>Today</ThemedText>
            <ThemedText style={{color:"#898989", fontSize:12}} >May 20, 2025</ThemedText>
          </View>
          <View style={{paddingVertical:5}}>
            <ThemedText>{concluded.length}/{tasks.length} Habits completed</ThemedText>
            <ThemedText style={{fontSize:14, color:"#898989"}}>
              {concluded.length === 0 ? "Put in the work!" : concluded.length === tasks.length-1 ? "Almost there!" : concluded.length === tasks.length ? "Great Job!" : "Keep going!"}
            </ThemedText>
          </View>
        </View>
        <View style={{marginVertical:10}}>
          <View style={styles.dailyTop}>
            <ThemedText>Your Habits</ThemedText>
            <ThemedText style={{color:Colors.primary, fontSize:14}}>Edit</ThemedText>
          </View>
          {
            tasks.map(({task, detail, id}, index)=>(
              <Task task={task} detail={detail} onPress={()=>handleTask(id)} clicked={concluded.includes(id)} key={index}/>
            ))
          }
        </View>
      </View>
      <Button onPress={()=>console.log('Hii')}>
        + Add Habit
      </Button>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'space-between',
    backgroundColor:'#FFF',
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
    justifyContent:'space-between'
  },
  progress:{
    position:'absolute',
    backgroundColor:"#7B61FF30",
    borderRadius:12
  }
});