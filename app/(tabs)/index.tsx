import { Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const fundoLongo = require('../../assets/images/area-de-mel-g.png')

  const link = () => {}
  const seCadastrar = ()=> {}

  export default function criarConta() {
    return (
  <View style={styles.Container}>
    <View style = {styles.ContainerTop}>
      <Text style={styles.Title}>Crie uma conta já!</Text>
      <View style={styles.InnerView}>
        <Text style={styles.Subtitle}>Já tem uma conta?</Text>
        <TouchableOpacity  onPress={link}> 
          <Text style={styles.Link}>  Entrar </Text>
        </TouchableOpacity>
      </View>
    </View>
    
    <Image style={styles.Image} source={fundoLongo} resizeMode="stretch"></Image>

    <View style = {styles.ContainerBottom}>
        <TextInput style={styles.Inputs} 
        placeholder="Nome:"/>
            <TextInput style={styles.Inputs} 
        placeholder="Email:"/>
            <TextInput style={styles.Inputs} 
        placeholder="CPf"/>
            <TextInput style={styles.Inputs} 
        placeholder="Senha:"/>
            <TextInput style={styles.Inputs} 
        placeholder="Repetir senha:"/>

      <Pressable style={styles.Button} onPress={seCadastrar}>
        <Text style={styles.Text} >Se cadastrar</Text>
      </Pressable>

    </View>
  </View>
  );
}

const styles = StyleSheet.create({
  Container:{
    flex: 1,
    backgroundColor: "#fef9e4",
    alignItems: 'center',
    justifyContent: "flex-start",
  },
  Image: {
    resizeMode: 'cover', // Garante que a imagem cubra toda a tela
    width: '100%',
    height: 100,
  },
  InnerView: {
    flexDirection: "row",
    justifyContent: "space-between", // Centraliza o conteúdo verticalmente
    alignItems: 'center',   // Centraliza o conteúdo horizontalmente
    maxWidth: "40%",
  },
  Title: {
    textAlign: 'center',
    fontSize: 50, 
    color: '#f9bf3a',
    marginBottom: "3%", 
    fontWeight: "bold", 
  },
  Subtitle: {
    color: '#180E13',
    textAlign: "center",
  },
  Inputs:{ 
    padding: 12,
    color: "#180E13",
    backgroundColor: "#fef9e4",
    borderColor: "#fef9e4",
    borderRadius: 20,
    marginVertical: 8, 
    width: "80%", 
    textAlign: "left",
  },
  ContainerTop:{
    flex: 0.4, 
    justifyContent: "center",
    alignItems: 'center', 
  },
  ContainerBottom:{
    flex: 1,
    backgroundColor: '#f9bf3a', // Nova cor de fundo para combinar com a imagem
    width: '100%',
    alignItems: 'center',
    paddingTop: 20, // Adicionei um padding para afastar o conteúdo do topo
  },
  Button:{
    marginTop: 3, 
    color:"FEF9E4",
    backgroundColor: "#fef9e4",
    borderColor: "#fef9e4",
    borderRadius: 15, 
    width: 90,
    height: 40,
  },
  Text: {
    padding: 8,
    color: '#180E13',
    fontSize: 12,
    textAlign: "center", 
    alignItems: "center", 
    fontWeight: "bold", 
  },
  Link:{
    color: '#180E13',
    textAlign: "center",
    textDecorationLine: 'underline',
  }
});
