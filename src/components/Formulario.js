import { Text, Modal,Button, SafeAreaView, StyleSheet, View, TextInput,ScrollView, Pressable} from 'react-native'
import React from 'react'

export default function Formulario({modalVisible, setModalVisible}) {
    
  return (
    
      <Modal animationType="fade" visible={modalVisible}>
        <SafeAreaView style={styles.container}>
          
          <ScrollView>
            
            <Text style={styles.titulo}>
           
                Nueva{""} <Text style={styles.tituloBold}>Cita</Text>{""}
                
            </Text>
            
            <View style={styles.field}>
              <Text style={styles.label}>Nombre Paciente</Text>
              <TextInput style={styles.input} placeholder= "Paciente" keyboardType='input'/>
            </View>

                    <View style={styles.field}>
              <Text style={styles.label}>Nombre Propietario</Text>
              <TextInput style={styles.input} placeholder= "Propietario" keyboardType='input'/>
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>correo electronico</Text>
              <TextInput style={styles.input} placeholder= "Correo" keyboardType='email-address'/>
            </View>
                <View style={styles.field}>
              <Text style={styles.label}>Celular</Text>
              <TextInput style={styles.input} placeholder= "Celular" keyboardType='phone-pad'/>
            </View>
               <View style={styles.field}>
              <Text style={styles.label}>Sintomas</Text>
              <TextInput style={styles.input} placeholder= "Sintomas" />
            </View>
             <Pressable style={styles.btncerrar}
             onPress={()=> setModalVisible(!modalVisible)}
             >
              <Text style={styles.btnTextcerrar} > Cerrar</Text></Pressable>
            </ScrollView>
    </SafeAreaView>
            </Modal>
      
  )
}
const styles= StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: "#346662ff"
  },
  titulo: {
    textAlign: "center",
    fontSize: 30,
    color:"#374151",
    fontWeight:"600"
  },
      field: {
    marginTop: 20,
    marginHorizontal: 30,
  },

  tituloBold:{
  fontWeight: "900",
  color: "#374151",
  },
     label: {
    color: "#FFF",
    marginBottom: 10,
    fontSize: 20,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 10,
  },
  btncerrar:{
    backgroundColor: "#6D28D9",
    padding: 15,
    marginTop: 10,
    marginHorizontal: 15,
    borderRadius: 10,
  },
  btnTextcerrar:{
    textAlign:"center",
    color: "#FFF",
    fontSize: 20,
    fontWeight: "900",
    textTransform: "uppercase",
  },

})

///<Button tittle="Cerrar"
            ////onPress={()=>console.log ("cerrar modal")}/>