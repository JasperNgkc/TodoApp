import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

  const LoginScreen = ({navigation}) => {
     const handlelogin = () => {
    navigation.navigate("HomeScreen")
  };
  return (
       <View style={styles.container}>
         <Text ></Text>
         <TextInput style={styles.input}/>
         <TextInput style={styles.input}/>
         <TouchableOpacity style={styles.button} onPress={handlelogin}> Login</TouchableOpacity> 
       </View>
     );
}
 
  const styles = StyleSheet.create({
     container: {
       flex: 1,
       justifyContent: 'center',
       alignItems: 'center',
       backgroundColor:"#fff"
     },
  
     input:{
      borderWidth:5,
      borderColor:"black",
      borderRadius:5,
      width:'80%',
      marginTop:5
     },
     button:{
      width:'80%',
      height: 50,
      backgroundColor:"blue"      

     }
   });
  export default LoginScreen;