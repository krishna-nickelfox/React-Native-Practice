import { FlatList, Image, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Theme } from '../../src/utils/theme'
import Card from './components/Card'
import { SafeAreaView } from 'react-native-safe-area-context'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/EvilIcons'

import { useNavigation } from '@react-navigation/native' 
import { useNotes } from '../../src/store/useNotes' 
const HomeScreen = () => {

    const navigation = useNavigation<any>()
const [refreshing, setRefreshing] = useState(false)

const [input,setInput] = useState('')
     const {loadNotes,notes}= useNotes()

const onRefresh = async () => {
  setRefreshing(true)
  await loadNotes(input)
  setRefreshing(false)
}
     useEffect(()=>{
        loadNotes(input)
     },[input])


  return (
   <SafeAreaView  style={styles.content}>
 

          <View style={styles.searchSection}>
              <View style={styles.searchContainer}>
                <TextInput  

                value={input}
                onChangeText={(val)=>{
                    setInput(val)
                }}

                placeholder='Search Something....'
                style={styles.searchInput}
                />
                <Icon2 style={styles.searchIcon} name='search' size={Theme.scale(20)} />
            </View>
          </View>


    {
        notes.length<=0 && <>
        
           <View style={styles.content}>
             <Image
                source={{
                    uri:'https://thumbs.dreamstime.com/b/forbidden-sign-notepad-icon-no-notepad-allowed-sign-taking-notes-prohibition-sign-do-not-taking-notes-forbidden-sign-400801187.jpg',
                    width: Theme.scale(300),
                    height: Theme.scale(300),
                }}
            
            />

           </View>
        </>
    }

    
         <FlatList

        ListHeaderComponent={()=>{
            return <>
          
            </>
        }}

        onRefresh={onRefresh}
          refreshing={refreshing}
          renderItem={({ item ,index})=><Card  data = {item} key={item.id} />}
          keyExtractor={(item,i)=>item.id}
data={notes}
 style={styles.cardContainer}
 showsVerticalScrollIndicator={false}
            />

        <TouchableOpacity 
        onPress={()=>{
            navigation.navigate('AddNote')
        }}
        style={styles.floatingButton}>
            <Icon  name='plus' size={30}  color={'white'}/>
        </TouchableOpacity>
 
   </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    content:{
        flex:1, 
        alignItems:'center',
        backgroundColor:Theme.colors.white,
        width:'100%'
        
    },
    cardContainer:{
        paddingHorizontal:Theme.scale(10),
        width:'100%',
        flexDirection:'column',
        rowGap:Theme.scale(10)
    },
    floatingButton:{
        width: Theme.scale(52),
        height: Theme.scale(52),
        backgroundColor: Theme.colors.floating,
        padding: Theme.scale(3),
        justifyContent:'center',
        alignItems:'center',
        borderRadius: Theme.scale(20),
        position:'absolute',
        bottom: Theme.scale(50),
        right: Theme.scale(30)
    },
    searchContainer:{
        flexDirection:'row',
        width:'100%',
        justifyContent:'center',
        paddingHorizontal: Theme.scale(10),
        borderWidth:1,
        alignItems:'center',
        marginBottom:20,
        borderRadius: Theme.scale(10),
        margin:'auto'
        
    },
    searchInput:{
        width:'100%',
        paddingVertical: Theme.scale(8),
        fontStyle:'italic',
        paddingHorizontal: Theme.scale(10),

    },
    searchIcon:{
        // marginRight: Theme.scale(20)
    },
    searchSection:{
        paddingHorizontal: Theme.scale(20)
    }
})