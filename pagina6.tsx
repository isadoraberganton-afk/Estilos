import { router } from "expo-router";
import { Button, ImageBackground, StyleSheet, Text, View } from "react-native";

export default function Pagina6() {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{
          uri: "https://mir-s3-cdn-cf.behance.net/projects/404/3286f2165106085.Y3JvcCwxOTczLDE1NDQsMTcxLDA.jpg",
        }}
        style={styles.card}
        imageStyle={styles.imagemDeFundo}
        resizeMode="cover"
      >
        <View>
          <Text style={styles.title}>LIQUID METAL</Text>
          <Text style={styles.subtitle}>• Holographic •</Text>
        </View>

        <Text style={styles.description}>
          Página inspirada na estética metálica iridescente dos anos 2000.
        </Text>

        <Button
          title="Voltar para Home"
          color="#c86fff"
          onPress={() => router.push("/")}
        />
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b14",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "90%",
    height: 350, 
    padding: 30,
    borderRadius: 30,
    overflow: "hidden",
    justifyContent: "space-between",

    borderWidth: 2,
    borderColor: "#dd84fa",
    shadowColor: "#ff0099",
    shadowOpacity: 0.8,
    shadowRadius: 25,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    elevation: 15,
  },

  imagemDeFundo: {
    opacity: 0.4,
    backgroundColor: "#1b1b2f",
    width: "100%",
    height: "100%",
    resizeMode: "stretch", // Força a imagem a esticar
  },

  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#ffffff",
    textAlign: "center",
    letterSpacing: 3,
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 16,
    color: "#82d8ff",
    textAlign: "center",
    marginBottom: 0,
  },

  description: {
    color: "#f1f1f5",
    textAlign: "center",
    lineHeight: 24,
    fontSize: 15,
    fontWeight: "600",
  },
});
