import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import AllItems from './screens/AllItems'
import LowStock from './screens/LowStock'
import CreateItem from './screens/CreateItem'


const Home = () => {
  const [view,setView] = useState<any>(0)
  const [data,setData] = useState([
    {id:1,name:"wheate",stock:30,unit:"kg",},
    {id:2,name:"Rice ",stock:4,unit:"kg",},
    {id:3,name:"Apple",stock:4,unit:"kg",},
    {id:4,name:"Banana",stock:9,unit:"kg",},
    {id:5,name:"Pulse",stock:20,unit:"kg"},
    {id:6,name:"Orange",stock:17,unit:"kg",}
])
  return (
    <>
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <View style={styles.buttonContainer}>
        <Pressable style={[styles.button,view===0 &&{backgroundColor:"green"}]}>
            <Text style={[styles.buttonText,view===0 &&{color:"white"}]} onPress={()=> setView(0)}>All Items</Text>
        </Pressable>
         <Pressable style={[styles.button,view===1 &&{backgroundColor:"green"}]}  onPress={()=> setView(1)}>
            <Text style={[styles.buttonText,view===1 &&{color:"white"}]}>Low Stocks</Text>
        </Pressable>
         <Pressable style={[styles.button,view===2 &&{backgroundColor:"green"}]} onPress={()=> setView(2)}>
            <Text style={[styles.buttonText,view===2 &&{color:"white"}]}>Create</Text>
        </Pressable>
      </View>
      {view ===0 && <AllItems data={data}/>}
      {view ===1 && <LowStock data={data?.filter((d:any)=> d?.stock<10)}/>}
      {view ===2 && <CreateItem data={data} setData={setData}/>}
    </View>
    </>
  )
}

export default Home

const styles = StyleSheet.create({
    container:{
        width:"100%",
        height:"100%",
        backgroundColor:"#fffff",
        padding:"4%"
    },
    title:{
        fontSize:24,
        fontWeight:"bold",
        color:"#333",
       
    },
    buttonContainer:{
        marginVertical:5,
        flexDirection:"row",
        gap:10
    },
    button:{
        paddingVertical:3.5,
        paddingHorizontal:10,
        borderRadius:50,
        borderWidth:0.8,
        borderColor:"green"
    },
    buttonText:{
        color:"green",
        fontSize:12
    }
})