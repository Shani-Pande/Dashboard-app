import { Text, View ,Button} from 'react-native'
import React from 'react'
const Home = ({navigation}:any) => {
  return (
    <View style={{flex:1,justifyContent:"center",alignItems:"center",gap:5}}>
      <Text style={{fontSize:20}}>Home</Text>
      <Button title="Go to Profile" onPress={() => navigation.navigate("Profile",{id:1,name:"shani"})} />
    </View>
  )
}

export default Home

