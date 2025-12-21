import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Theme } from '../../src/utils/theme'
import { ErrorMessage, Formik, FormikHelpers } from 'formik'
import * as yup from 'yup'
import { Toast } from 'toastify-react-native'
import Icon from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
import { noteService } from '../../src/service/Notes.service'
import { InputNote } from '../../src/models/Notes'
import { useNotes } from '../../src/store/useNotes'
const {colors,scale} = Theme
const AddNoteScreen = () => {
    const navigation = useNavigation<any>()
 
    const {addNote} = useNotes()

    const initialValues: InputNote = {
        title: '',
        description:''
    }

    const onSubmitHandler = async(value:InputNote,helpers:FormikHelpers<InputNote>)=>{
        try {
          await  addNote(value)
            Toast.success("Note Added",'bottom')
            console.log("form submit")
            helpers.resetForm()
            navigation.replace("Home")
        } catch (error) {
            console.log(error);
            
        }
    }

    const validationSchema = yup.object({
        title: yup.string().required("Title is Required"),
        description : yup.string().required("Description is Required")
    })

  return (
    <SafeAreaView style={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}
        onPress={()=>navigation.goBack()}
        >
            <Icon  name='chevron-back-outline' color={colors.white} size={20} />
        </TouchableOpacity>
        <Text style={styles.title}>Add Note</Text>
      </View>

        <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmitHandler}
        >
            {({values,handleSubmit,setFieldValue,isValid})=>{
                return <View style={styles.formContainer}>

                <View>
                    <Text>Title</Text>
                    <TextInput 
                    onChangeText={(text)=>setFieldValue('title',text)}
                    placeholder='Enter Note Title'
                    placeholderTextColor={Theme.colors.gray}
                        style={styles.formInput}
                    />
                  <ErrorMessage
                  name='title'
                  render={(msg)=>{
                    return  <Text style={styles.errorMessage}>{msg}</Text>
                  }}
                  />
                </View>



                   <View>
                    <Text>Description</Text>
                    <TextInput 
                    onChangeText={(text)=>setFieldValue('description',text)}
                    placeholder='Enter Note Description'
                    placeholderTextColor={Theme.colors.gray}
                        style={[styles.formInput,{
                            height:scale(150)
                        }]}
                        multiline
                        numberOfLines={5}
                        
                    />
                  <ErrorMessage
                  name='description'
                  render={(msg)=>{
                    return  <Text style={styles.errorMessage}>{msg}</Text>
                  }}
                  />
                </View>


                <TouchableOpacity
                onPress={handleSubmit}
                disabled={!isValid}
                style={styles.submitForm}
                >
                        <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>

                </View>
            }}
        </Formik>


    </SafeAreaView>
  )
}

export default AddNoteScreen

const styles = StyleSheet.create({
    backButton:{
        width:scale(30),
        height:scale(30),
        alignItems:'center',
        justifyContent:'center',
        backgroundColor: colors.update,
        borderRadius: scale(40)
    },
    header:{
        flexDirection:'row',
        alignItems:'center',
        gap: scale(10)
    },
    content:{
        flex:1,
        paddingHorizontal: scale(20),
        backgroundColor: Theme.colors.white
    },
    title:{
        fontSize: scale(30),
        fontWeight:'600'
    },
    formContainer:{
        width:'100%',
        paddingVertical: scale(20),
        rowGap:scale(10)
    },
    formInput:{
        width:'100%',
        borderColor: Theme.colors.gray,
        borderWidth: scale(1),
        paddingVertical: scale(10),
        paddingHorizontal: scale(10),
        borderRadius: scale(5)
    },
    submitForm:{
        width:'100%',
        backgroundColor: colors.floating,
        paddingVertical: scale(10),
        justifyContent:'center',
        alignItems:'center',
        borderRadius: scale(6)
    },
    buttonText:{
        fontSize: scale(14),
        color : colors.white
    },
    errorMessage:{
        color: colors.delete
    }
})