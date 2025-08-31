// /**
//  * Sample React Native App
//  * https://github.com/facebook/react-native
//  *
//  * @format
//  */

// import { NewAppScreen } from '@react-native/new-app-screen';
// import { StatusBar, StyleSheet, useColorScheme, View,Text } from 'react-native';
// import {
//   SafeAreaProvider,
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';

// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <Text>this my app and i will make chnages in to this</Text>
//     </SafeAreaProvider>
//   );
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default App;


// import { 
//   StyleSheet, 
//   Text, 
//   View, 
//   Image,
//   Button, 
//   TouchableOpacity, 
//   Alert, 
//   Pressable, 
//   useColorScheme, 
//   ScrollView 
// } from 'react-native'
// import React from 'react'
// import { SafeAreaView } from 'react-native-safe-area-context'

// const App = () => {

//   const theme: any = useColorScheme()
//   const backgroundColor: any = theme === "dark" ? "black" : "white"
//   const textColor: any = theme === "dark" ? "white" : "black"

//   return (
//     <SafeAreaView style={[styles.container, { backgroundColor: backgroundColor }]}>

//       <ScrollView      horizontal   // 👈 makes it scroll sideways
//         showsHorizontalScrollIndicator={false} // optional: hides scrollbar
//         contentContainerStyle={{ paddingHorizontal: 10 ,margin:10}} // spacing  // optional: hides scrollbar
//       >
//         {/* <Text style={[styles.text, { color: textColor }]}>
//           App this is my react native app so I can make changes inside this
//         </Text> */}

//         <Image 
//           style={[{ width: 80, height: 80 , borderRadius:50}, styles.chuld2]} 
//           source={{ uri: "https://images.unsplash.com/photo-1755542366683-282c366982a1?q=80&w=387&auto=format&fit=crop" }} 
//         />

//         <Pressable style={[{ backgroundColor: "gray" ,borderRadius:50}, styles.chuld3]}>
//           <Text style={{ color: textColor, textAlign:"center" }}>Pressable button</Text>
//         </Pressable>

//         {/* Multiple boxes to test scrolling */}
//         <View style={{ width: 80, height: 80, backgroundColor: "gray", margin: 5 ,borderRadius:50}} />
//         <View style={{ width: 80, height: 80, backgroundColor: "pink", margin: 5 ,borderRadius:50}} />
//         <View style={{ width: 80, height: 80, backgroundColor: "blue", margin: 5 ,borderRadius:50}} />
//         <View style={{ width: 80, height: 80, backgroundColor: "skyblue", margin: 5,borderRadius:50 }} />
//         <View style={{ width: 80, height: 80, backgroundColor: "orange", margin: 5 ,borderRadius:50}} />
//         <View style={{ width: 80, height: 80, backgroundColor: "gray", margin: 5,borderRadius:50 }} />
//         <View style={{ width: 80, height: 80, backgroundColor: "pink", margin: 5,borderRadius:50 }} />
//         <View style={{ width: 80, height: 80, backgroundColor: "blue", margin: 5 ,borderRadius:50}} />
//         <View style={{ width: 80, height: 80, backgroundColor: "skyblue", margin: 5 ,borderRadius:50}} />
//         <View style={{ width: 80, height: 80, backgroundColor: "orange", margin: 5 ,borderRadius:50}} />

//       </ScrollView>
//     </SafeAreaView>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   text: {
//     fontSize: 18,
//     marginBottom: 10,
//   },
//   chuld1: {
//     width: 80,
//     height: 80,
//     backgroundColor: "red"
//   },
//   chuld2: {
//     width: 80,
//     height: 80,
//     backgroundColor: "yellow"
//   },
//   chuld3: {
//     width: 80,
//     height: 80,
//     backgroundColor: "green",
//     marginVertical: 10,
//     justifyContent: "center",
//     alignItems: "center"
//   }
// })
// const data = [
//   {id:1,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:2,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:3,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:4,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:5,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:6,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:7,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:8,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:9,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:10,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:11,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:12,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:13,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:14,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:15,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:16,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
//   {id:17,name:"shani",email:"shnai1233ndjn.com",Image:"https://images.unsplash.com/photo-1755380549803-c6ab36193884?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}

// ]
// import { StyleSheet, Text, useColorScheme, View ,Image} from 'react-native'
// import React from 'react'
// import { FlatList } from 'react-native';
// const App = () => {
//   const theme = useColorScheme()
//   const backgroundColor = theme === "dark" ? "black": "white"
//   const textColor = theme === "dark" ? "white" : "black"
//   return (
//     <View style={[styles.container,{backgroundColor:backgroundColor}]}>
//       <Text style ={{color:textColor}}>App</Text>
//       <FlatList data={data}
//       numColumns={3}
//      keyExtractor={(item:any) => item.id}
//       renderItem={({item}:any)=>(
//         <View style={styles.card}>
//          <Image style ={{width:50,height:50,borderRadius:50}} source={{uri:item.Image}}/>
//          <Text style={styles.text}>{item.name}</Text>
//          <Text style={styles.text}>{item.email}</Text>
//       </View>
//       )}/>

//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container:{
//     flex:1,
//     margin:10,
//   },
//   card:{
//     width:90,
//     height:100,
//     backgroundColor:"white",
//     margin:6,
//     borderRadius:5,
//     alignItems: "center"
//   },
//   text:{
//     fontSize:15
//   }
// })

// import { StyleSheet, Text, useColorScheme, View, Button } from 'react-native'
// import React, { useState } from 'react'
// import { TextInput } from 'react-native'


// const App = () => {
//   const [text, setText] = useState("")
//   const [submitText, setSubmitText] = useState("")
//   const theme = useColorScheme()
//   const backgroundColor: any = theme === "dark" ? "black" : "white"
//   const textColor: any = theme === "dark" ? "white" : "black"

//   const handleSubmit = () => {
//     setSubmitText(text)
//     setText("")
//   }
//   return (
//     <View style={[{ backgroundColor: backgroundColor }, styles.container]}>
//       <Text style={{ color: textColor }}>We are Learning How to take Inur form user</Text>
//       <TextInput style={styles.textinput}
//         placeholder="Enter Text"
//         value={text}
//         onChangeText={setText}
//       />
//       <Button title="Submit" onPress={handleSubmit} />
//       {submitText ? (
//         <Text>Result {submitText}</Text>
//       ) : null}
//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//     gap: 10
//   },
//   textinput: {
//     width: "100%",
//     padding: 10,
//     borderColor: "black",
//     borderWidth: 1,
//     borderRadius: 5
//   }
// })


// import React from 'react'
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// const Tab = createBottomTabNavigator();
// const Stack = createNativeStackNavigator()
// import Home from './src/screens/Home';
// import Profile from './src/screens/Profile';
// import Search from './src/screens/Search';
// import Icon from 'react-native-vector-icons/AntDesign'

// const Rootstack = ()=>{
//   return (
//     <Stack.Navigator initialRouteName="Home">
//       <Stack.Screen name="Home" component={Home} />
//       <Stack.Screen name="Profile" component={Profile} />
//       <Stack.Screen name="Search" component={Search} />
//     </Stack.Navigator>
//   )
// }

// function TabNaviagtor() {
//   return (
//     <Tab.Navigator
//       screenOptions={
//         {
//           tabBarActiveTintColor: "red",
//           tabBarInactiveTintColor: "green",
//           tabBarLabelStyle: {
//             fontSize: 10
//           }
//         }
//       }>
//       <Tab.Screen
//         name="Home"
//         component={Home}
//         options={{
//           headerShown: false,
//           tabBarActiveTintColor: "blue",
//           tabBarIcon: () => (
//             <Icon name="home" color="purple" size={25} />
//           )
//         }}
//       />
//       <Tab.Screen
//         name="Profile"
//         component={Profile}
//       />
//       <Tab.Screen
//         name="Search"
//         component={Search}
//       />
//     </Tab.Navigator>
//   );
// }

// const App = () => {
//   return (
//     <NavigationContainer>
//       <TabNaviagtor />
//     </NavigationContainer>
//   )
// }

// export default App

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Home from './src/Home'

const App = () => {
  return (
    <View>
      <Home/>
    </View>
  )
}

export default App

const styles = StyleSheet.create({})