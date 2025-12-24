import React from 'react'
import {
  Modal,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  TextInput,
  View,
  TouchableOpacity,
  Switch
} from 'react-native'
import { Theme } from '../../../src/utils/theme'
import { ErrorMessage, Formik, FormikHelpers } from 'formik'
import { useNotes } from '../../../src/store/useNotes'
import { InputNote } from '../../../src/models/Notes' 
import * as yup from 'yup'
import { useToast } from '../../../src/store/useToast'
const {colors,scale} = Theme
const UpdateModal = ({ visible, setVisible ,data}: any) => {


    const {updateNote} = useNotes()
    const {show} = useToast()

     
    
        const initialValues: InputNote = {
            title: data.title ||"",
            description:data.description ||"",
            isComplete: data.isComplete  || false
        }
    
        const onSubmitHandler = async(value:InputNote,helpers:FormikHelpers<InputNote>)=>{
            try { 
                updateNote(data.id,value)
                show("Note Updated",'success')  
                setVisible(false)
            } catch (error:any) {
                show(error.message,'error')  

                
            }
        }
    
        const validationSchema = yup.object({
            title: yup.string().required("Title is Required"),
            description : yup.string().required("Description is Required")
        })


  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => setVisible(false)} // Android back button
    >
      {/* BACKDROP */}
      <TouchableWithoutFeedback onPress={() => setVisible(false)}>
        <View style={styles.backdrop}>
          {/* STOP PROPAGATION */}
          <TouchableWithoutFeedback>
            <View style={styles.container}>
              <Text style={styles.title}>Update</Text>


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
                            value={values.title}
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
                            value={values.description}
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


                          <View
                          style={{
                            flexDirection:'row',
                            alignItems:'center',
                            gap:scale(10)
                          }}
                          >
                           <Switch
                           onValueChange={(val)=>setFieldValue('isComplete',val) as any}
                              value={values.isComplete}
                              trackColor={{
                                true:colors.delete,
                                false:colors.floating,

                              }}
                              ios_backgroundColor={colors.update}
                              thumbColor={colors.white}
                            />
                            <Text>Status</Text>
                           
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
                                <Text style={styles.buttonText}>Update</Text>
                        </TouchableOpacity>
        
                        </View>
                    }}
                </Formik>




            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  )
}

export default UpdateModal


const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  content:{
          flex:1,
          paddingHorizontal: scale(20),
          backgroundColor: Theme.colors.white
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