import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";

export default function Pagina5() {
  return (
    <ImageBackground
      source={{ uri: "https://i.pinimg.com/1200x/59/01/6f/59016fb49fb58cdd040392e5d318ff21.jpg" }}
      style={styles.fundo}
      imageStyle={styles.img}
    >
      <View style={styles.container}>

        <View style={styles.card}>
          <Text style={styles.titulo}>Glassmorphism UI</Text>

          <Text style={styles.subtitulo}>
            Interface moderna com efeito de vidro
          </Text>

          <View style={styles.div1}>
            <Text style={styles.texto}>👤 Perfil</Text>
          </View>

          <View style={styles.div2}>
            <Text style={styles.texto}>📊 Estatísticas</Text>
          </View>

          <View style={styles.div3}>
            <Text style={styles.texto}>💬 Mensagens</Text>
          </View>

          <View style={styles.div4}>
            <Text style={styles.texto}>⚙️ Configurações</Text>
          </View>

          <TouchableOpacity style={styles.botaoHome} onPress={() => router.push("/")}>
            <Text style={styles.txtBotao}>Voltar para Home</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
  },
  img: {
    resizeMode: "cover",
  },
  container: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.25)", 
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "95%",
    padding: 20,
    borderRadius: 30,
    backgroundColor: "rgba(228, 173, 227, 0.38)", 
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.35)",
    shadowColor: "#000000",
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 15,
  },
  titulo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 15,
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 25,
  },
  div1: {
   
    backgroundColor: "rgba(154, 149, 251, 0.5)",
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(154, 149, 251, 0.5)",
  },
  div2: {
    
    backgroundColor: "rgba(154, 149, 251, 0.5)",
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(154, 149, 251, 0.5)",
  },
  div3: {
   
    backgroundColor: "rgba(154, 149, 251, 0.5)",
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(154, 149, 251, 0.5)",
  },
  div4: {
   
    backgroundColor: "rgba(154, 149, 251, 0.5)",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(154, 149, 251, 0.5)",
  },
  texto: {
    color: "#ffffff", 
    fontSize: 18,
    fontWeight: "600",
  },
  botaoHome: {
    backgroundColor: "rgba(219, 95, 240, 0.5)",
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
  },
  txtBotao: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
