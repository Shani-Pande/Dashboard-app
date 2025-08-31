import { StyleSheet, Text, View } from 'react-native'
import { FlatList } from 'react-native'

const LowStock = ({data}:any) => {
  return (
      <View>
                <View style={styles.headingContainer}>
                    <Text style={styles.headingText}>Item</Text>
                    <Text style={styles.headingText}>Quantity</Text>
                </View>
                <FlatList
                    data={data}
                    keyExtractor={(item: any) => item.id}
                    renderItem={({ item }: any) => (
                        <View style={[styles.itemConatainer,item.stock <10 ? {backgroundColor:"red"}:{backgroundColor:"green"}]}>
                            <Text style={styles.itemText}>{item?.name}</Text>
                            <Text style={styles.itemText}>{item?.stock}</Text>
                        </View>
                    )}
                    contentContainerStyle={
                        {gap:10}
                    }
                />
            </View>
  )
}

export default LowStock

const styles = StyleSheet.create({
    headingContainer: {
        flexDirection: "row",
        paddingHorizontal: 15,
        justifyContent: "space-between",
        paddingVertical:10
    },
    headingText: {
        fontSize: 16,
        fontWeight: "400"
    },
    itemConatainer:{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 15,
        paddingVertical:10,
        borderRadius:10
    },
    itemText:{
        fontSize: 13,
        fontWeight: "400"
    }
})