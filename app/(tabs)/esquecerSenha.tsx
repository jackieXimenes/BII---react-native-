import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';

const comeia = require('../../assets/images/comeia-de-bloqueio.png')
const favo = require('../../assets/images/Favo-de-mel.png')

export default function esquecerSenha() {
  return (
  <View style={styles.Container}>
    <Image style={styles.Image} source={comeia}/>
    <View style={styles.ContentContainer}>
      <Text style={styles.Title}>Esqueceu sua senha?</Text>
      <Text style={styles.SimpleText}>Coloque seu CPF e enviaremos o link para criar uma nova ao seu e-mail cadastrado</Text>
      
      <TextInput 
      style={styles.Input}
      placeholder='CPF:'/>
    </View>

    <View style={styles.ButtonView}>
      <TouchableOpacity style={styles.Button}>
        <Text style={styles.ButtonText}>Mudar senha</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.Button}>
        <Text style={styles.ButtonText}>Voltar a página inicial</Text>
      </TouchableOpacity>
    </View>
  
  <Image style={styles.SecondImage} source={favo}/>
  </View>

  );
}

const styles = StyleSheet.create({
  Container:{
    flex: 1,
    backgroundColor: "#fef9e4",
    alignItems: 'center',
  },
  Image: {
    flex: 1,
    resizeMode: 'cover', // Garante que a imagem cubra toda a tela
    position: 'absolute', // Permite que outros elementos fiquem por cima
    width: '100%',
    height: '100%',
  },
  ContentContainer: {
    flex: 1,
    justifyContent: "flex-end", // Centraliza o conteúdo verticalmente
    alignItems: 'center',   // Centraliza o conteúdo horizontalmente
    padding: 20,
    maxHeight: "60%",
  },
  Title: {
    textAlign: 'center',
    fontSize: 20, 
    color: '#180E13',
    marginBottom: "3%", 
    fontWeight: "bold", 
  },
  SimpleText: {
    color: '#180E13',
    paddingLeft:50,
    paddingRight:50,
    textAlign: "center",
  },
  Input:{
    padding: 12,
    color: "#fef9e4",
    marginVertical: "5%", // Usei marginVertical para simplificar
    backgroundColor: "#A45B14",
    borderColor: "#A45B14",
    borderRadius: 12,
    width: "85%", // Ocupa 85% do contêiner pai
    textAlign: "left",
  },
  ButtonView:{
    flexDirection: "row",
    justifyContent: 'space-between',
    width: "75%",
    marginTop: -10, 
  },
  Button:{
    color:"FEF9E4",
    backgroundColor:"#A45B14",
    borderColor:"#A45B14", 
    borderRadius: 15, 
    width: 90,
    height: 50,
  },
  ButtonText: {
    padding: 8,
    color: "#fef9e4",
    fontSize: 12,
    textAlign: "center", 
    alignItems: "center", 
  },
  SecondImage:{
    width: "20%", 
    height: "20%",
  }
});
