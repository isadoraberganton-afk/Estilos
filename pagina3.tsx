import { router } from "expo-router";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Pagina3() {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Metro UI</Text>

      <View style={styles.div1}>
        <Text style={styles.texto}>🎵 Música</Text>
      </View>

      <View style={styles.div2}>
        <Text style={styles.texto}>📷 Fotos</Text>
      </View>

      <View style={styles.div3}>
        <Text style={styles.texto}>💬 Chat</Text>
      </View>

      <View style={styles.div4}>
        <Text style={styles.texto}>🎮 Jogos</Text>
      </View>

      <View style={styles.div5}>
        <Text style={styles.texto}>🌎 Internet</Text>
      </View>

      <View style={styles.botao}>
        <Button
          title="Voltar para Home"
          color="#f36123"
          onPress={() => router.push("/")}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 15,
  },

  titulo: {
    color: "white",
    fontSize: 38,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  div1: {
    marginTop:80,
    height: 90,
    backgroundColor: "#00BFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  div2: {
    height: 90,
    backgroundColor: "#fe379b",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  div3: {
    height: 90,
    backgroundColor: "#32CD32",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  div4: {
    height: 90,
    backgroundColor: "#FFD700",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  div5: {
    height: 90,
    backgroundColor: "#A020F0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  texto: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  botao: {
    marginTop: 10,
  },
});