import React,{useState} from 'react';
import { StyleSheet, Text, View, SafeAreaView, Pressable, Modal } from 'react-native';
import Formulario from './src/components/Formulario';

export default function App() {
  //hooks primero
  const [modalVisible,setModalVisilbe]=useState(false)


  return (
    <SafeAreaView style={styles.container}>
    
      <Text  style={styles.title}>
        App de citas medicas{""}

      <Text style={styles.tittlebold}>Veterinaria</Text>
      </Text>
      <Pressable onPress={()=> setModalVisilbe(!modalVisible)} 
      style={styles.btnnuevacita}>
        <Text style={styles.btnTextNuevaCita}> nueva cita
        </Text>        
      </Pressable>
      <Formulario modalVisible={modalVisible} 
      setModalVisible={setModalVisilbe}
      
      
      
      />
      
      
     
    
    </SafeAreaView>
    
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  title: {
    textAlign: "center",
    fontSize: 30,
    color: "#374151",
    fontWeight: "600",
  
  },
  tittlebold: {
  fontWeight: "900",
  color: "#602809",  
  },
  btnnuevacita:{
    backgroundColor: "#6D28D9",
    padding: 15,
    marginTop: 10,
    marginHorizontal: 20,
    borderRadius: 10,
  },
  btnTextNuevaCita:{
    textAlign:"center",
    color: "#FFF",
    fontSize: 20,
    fontWeight: "900",
    textTransform: "uppercase",
  },
});
