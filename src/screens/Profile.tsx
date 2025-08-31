import { View, Text ,Button} from 'react-native'
import React from 'react'

const Profile = ({navigation,route}:any) => {
    const {id,name}=route.params
  return (
    <View style={{flex:1,justifyContent:"center",alignItems:"center",gap:5}}>
      <Text>Profile</Text>
      <Text>id:{id} Name : {name}</Text>
      <Button title=" Go to Search" onPress={()=> navigation.navigate("Search")}/>
    </View>
  )
}

export default Profile