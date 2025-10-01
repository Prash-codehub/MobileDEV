import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  // const[val,SetVal]=useState(0);
  // const[dis,SetDis]=useState(0);


  // const incVal=()=>{
  //   SetVal(val+1);
  //   SetDis(val);
  // }
  // const incDel=()=>{
  //   SetVal(val-1);
  //   SetDis(val);
   const [val, setVal] = useState(0);

  const incVal = () => {
    setVal(prev => prev + 1);
  };

  const decVal = () => {
    setVal(prev => prev - 1);
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.divBtn}>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.txt} onPress={()=>decVal()}>decrease(-)</Text>
        </TouchableOpacity>
        <Text>{val}</Text>
        <TouchableOpacity style={styles.btn} onPress={()=>incVal()}>
          <Text style={styles.txt}>increase(+)</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </View>
  );

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e1a8d2ff",
    alignItems: "center",
    justifyContent: "center",
  },
  btn: {
    backgroundColor: "#f4fe97ff",
    borderRadius: 6,
    padding: 12,
    margin:8,
  },
  divBtn: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
  },
  txt:{
    fontSize:18,
  }
});
