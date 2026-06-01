import { router } from "expo-router";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Pagina7() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Soft UI</Text>

        <Text style={styles.subtitle}>
          Design moderno e minimalista
        </Text>

        <Text style={styles.description}>
          Interface inspirada no Neumorphism, com sombras suaves e visual clean.
        </Text>

        <View style={styles.player}>
          <Text style={styles.music}>🎵 Música Atual</Text>
          <Text style={styles.artist}>Shakira - El Dorado</Text>
        </View>

        <Button
          title="Voltar para Home"
          color="#9998f9"
          onPress={() => router.push("/")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#dfe7ff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "90%",
    padding: 30,
    borderRadius: 35,
    backgroundColor: "#b3c3f3",

    shadowColor: "#ffffff",
    shadowOffset: {
      width: -8,
      height: -8,
    },
    shadowOpacity: 1,
    shadowRadius: 15,

    elevation: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#44507a",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 18,
    color: "#7380aa",
    textAlign: "center",
    marginBottom: 20,
  },

  description: {
    textAlign: "center",
    color: "#6b769c",
    marginBottom: 25,
    lineHeight: 22,
  },

  player: {
    backgroundColor: "#dfe7ff",
    borderRadius: 25,
    padding: 20,
    marginBottom: 25,

    shadowColor: "#ffffff",
    shadowOffset: {
      width: -5,
      height: -5,
    },
    shadowOpacity: 1,
    shadowRadius: 10,

    elevation: 8,
  },

  music: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#44507a",
  },

  artist: {
    marginTop: 5,
    color: "#7380aa",
  },
});