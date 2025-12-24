import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Theme } from '../../../src/utils/theme'
import Icon from 'react-native-vector-icons/AntDesign' 
import { Note } from '../../../src/models/Notes'
import { useNotes } from '../../../src/store/useNotes'
import UpdateModel from './UpdateModel' 
import moment from 'moment'
import { useToast } from '../../../src/store/useToast'
const Card = ({data}:{
  data:Note
}) => {
  const [visiable,setVisible] = useState(false)
 
  const {deleteNote} = useNotes()
  const {show} = useToast()

  return (
   <>
   
    <View style={styles.card}>
      <Text style={[
        styles.title,
        data.isComplete && styles.completeText
      ]}>{data.title}</Text>
      <Text style={styles.description}>{data.description}</Text>
      <Text style={styles.updateText}>{moment(data.updated_at).format("LLL")}</Text>
      <View style={styles.buttonsContainer}>

        <TouchableOpacity 
        onPress={()=>setVisible(!visiable)}
        style={styles.editButton}
        >
          <Icon name='edit' size={Theme.scale(20)} color={Theme.colors.white} />
        </TouchableOpacity>

           <TouchableOpacity  
  onPress={()=>{
    deleteNote(data.id)
    show("Note Deleted !","success")
  }}
style={styles.deleteIcon}
        >
          <Icon name='delete' size={Theme.scale(20)} color={Theme.colors.white} />
        </TouchableOpacity>

      </View>
    </View>
    <UpdateModel 
    data={data}
    visible={visiable} setVisible={setVisible}
    vi />
   </>
  )
}

export default Card

const styles = StyleSheet.create({
    card:{
        paddingVertical:Theme.scale(10),
        paddingHorizontal:Theme.scale(20),
        borderColor:Theme.colors.gray,
        borderWidth:Theme.scale(1),
        width:'100%',
        boxShadow:'3px 5px .1px rgba(0, 0, 0, 0.33)',
        borderRadius: Theme.scale(5),
        marginBottom: Theme.scale(10)
    },
    title:{
      fontSize: Theme.scale(20),
      fontWeight:'600'
    },
    description:{
      fontSize:Theme.scale(16),
      paddingVertical: Theme.scale(2)
    },
    updateText:{
      fontSize: Theme.scale(14),
      color: Theme.colors.gray
    },
    buttonsContainer:{
      width:'100%',
      justifyContent:'flex-end',
      flexDirection:'row',
      alignItems:'flex-end',
      gap: Theme.scale(3),
      cursor:'pointer'
    },
    editButton:{
      backgroundColor: Theme.colors.update,
      width: Theme.scale(32),
      height: Theme.scale(32),
      justifyContent:'center',
      alignItems:'center',
      borderRadius: Theme.scale(24),
      padding:Theme.scale(2)
    },
    deleteIcon:{
        backgroundColor: Theme.colors.delete,
      width: Theme.scale(32),
      height: Theme.scale(32),
      justifyContent:'center',
      alignItems:'center',
      borderRadius: Theme.scale(24),
      padding:Theme.scale(2)
    },
    completeText:{
      textDecorationLine:'line-through',
      color: Theme.colors.delete,
      fontWeight:'800'
    }
})