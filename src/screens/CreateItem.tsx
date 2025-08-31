import { StyleSheet, View, TextInput, Pressable, Text } from 'react-native'
import { FlatList } from 'react-native'
import React, { useState } from 'react'
const CreateItem = ({ data ,setData }: any) => {
  const [item, setItem] = useState<any>("")
  const [stock, setStock] = useState<any>("")
  const [editItem,setEditItem] = useState<any>(false)
  const [Itemid, setItemid] = useState<any>(null)
  const addItemHandler =()=>{
    const newItwem:any = {
      id:Date.now(),
      name:item,
      stock:stock
    }
    setData([...data,newItwem])
    setItem("")
    setStock("")
  }

  const handleDeleteItem = (id:any)=>{
     const newata = data.filter((d:any)=>d.id !==id)
     setData(newata)
  }

  const handleEditItem = (item:any)=>{
    setEditItem(true)
    setItem(item?.name)
    setItemid(item.id)
  }
  const updateItem = ()=>{
    const editData = data?.map((data:any)=> data?.id === Itemid ? { ...data,name:item,stock:stock}:data)
    setData(editData)
     setEditItem(false); // exit edit mode
  setItem("");
  setStock("");
  }
  return (
    <View style={styles?.container}>
      <TextInput
        placeholder="Enter an Item name"
        placeholderTextColor="#999"
        style={styles.input}
        value={item}
        onChangeText={(item: any) => setItem(item)}
      />
      <TextInput
        placeholder="Enter Stock name"
        placeholderTextColor="#999"
        style={styles.input}
        value={stock}
        onChangeText={(item: any) => setStock(item)}
      />
      <Pressable style={styles.button} onPress={()=>editItem ? updateItem():addItemHandler()}>
        <Text>{ editItem ? "Edit Item In Stock":"Add Item In Stock"}</Text>
      </Pressable>
      <View>
          <Text style={styles.headingText}>All Items In Stock</Text>
        <FlatList
          data={data}
          keyExtractor={(item: any) => item.id}
          renderItem={({ item }: any) => (
            <View style={[styles.itemConatainer, item.stock < 10 ? { backgroundColor: "#FCA5A5" } : { backgroundColor: "#86EFAC" }]}>
              <Text style={styles.itemText}>{item?.name}</Text>
              <Text style={styles.itemText}>{item?.stock}</Text>
              <View style={{flexDirection:"row",gap:10}}>
                <Pressable onPress={()=> handleEditItem(item)}>
                   <Text style={styles.itemText}>Edit</Text>
                </Pressable>
                <Pressable onPress={()=> handleDeleteItem(item.id)}>
                   <Text style={styles.itemText}>Delete</Text>
                </Pressable>
            </View>
            </View>
          )}
          contentContainerStyle={
            { gap: 10 }
          }
        />
      </View>
    </View>
  )
}

export default CreateItem

const styles = StyleSheet.create({
  container: {
    paddingVertical: "4%",
    gap: 10
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#07f6BFFf",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7
  },
  button: {
    backgroundColor: "#B794F4",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    alignItems: "center"
  },
  headingContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    justifyContent: "space-between",
    paddingVertical: 10
  },
  headingText: {
    fontSize: 16,
    fontWeight: "400",
    margin:10
  },
  itemConatainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10
  },
  itemText: {
    fontSize: 13,
    fontWeight: "500",
    color:"black"
  }
})