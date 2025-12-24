import * as React from 'react';
import { StatusBar } from 'react-native'; 
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import { NavigationContainer } from '@react-navigation/native';
import AddNoteScreen from './screens/AddNoteScreen'; 
import AnimatedModel from './src/components/AnimatedModel';
// import { DatabaseProvider } from '@nozbe/watermelondb/react'
// import { database } from './src/models/index.native';


const Stack = createNativeStackNavigator()
 

export default function App() {
  return <>
  {/* <DatabaseProvider database={database}>  */}
 
  <StatusBar backgroundColor={'transparant'} translucent barStyle={'dark-content'} />
  <AnimatedModel/>
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name='Home' component={HomeScreen} options={{
        headerShown:false
      }} />

      <Stack.Screen name='AddNote' component={AddNoteScreen} options={{
        headerShown:false
      }} />
    </Stack.Navigator>
  </NavigationContainer>
      {/* </DatabaseProvider> */}
  </>;
}