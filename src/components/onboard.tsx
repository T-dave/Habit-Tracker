import React from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";
import { ThemedText } from "./themed-text";

const { width } = Dimensions.get("window");

const OnboardingItem = ({ item }: any) => {
  return (
    <View style={[styles.container, { width }]}>
      <View style={styles.textContainer}>
        
        <Image style={styles.image} source={item.image} resizeMode="contain"/>
        <View style={styles.texts}>
          <ThemedText type={item.id === "1" ?"title" : "subtitle"} style={{textAlign:'center'}}>{item.title}</ThemedText>
          <View style={{width:'80%'}}>
            <ThemedText style={styles.desc}>
                {item.description}
            </ThemedText>
          </View>
        </View>
      </View>
    </View>
  );
};

export default OnboardingItem;

const styles = StyleSheet.create({
  container: {
    padding:20
  },
  image: {
    width: "100%",
    height: "50%",
    marginVertical:20
  },
  textContainer: {
    flex: 1,
    padding:8,
  },
  desc: {
    marginTop: 10,
    color:'#00000092',
    textAlign:'center',
    fontSize:18
  },
  texts:{
    alignItems:'center'
  }
});