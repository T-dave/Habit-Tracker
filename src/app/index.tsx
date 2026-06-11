import { getTasks, initializeTasks } from "@/data/init";
import { useEffect, useState } from "react"
import { ActivityIndicator, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Colors } from "@/constants/theme";
export default function Index(){
    useEffect(() => {
        
    const loadTasks = async () => {
        await initializeTasks();
        const onboarded = await AsyncStorage.getItem('onboarded');
        if (onboarded === 'true'){
            router.replace('/home');
        }else{
            router.replace('/onboard');
        }
    };
    loadTasks();
    
    }, []);
    return(
        <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
            <ActivityIndicator size={60} color={Colors.primary}/>
        </View>
    )
}