import { router } from "expo-router";
import { View, Text, Button, StyleSheet, Image } from "react-native";

export default function Pagina9() {
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>LUXURY</Text>

      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
        }}
        style={styles.imagem}
      />

      <View style={styles.div1}>
        <Text style={styles.titulo}>
          HIGH FASHION
        </Text>

        <Text style={styles.texto}>
          A estética Luxury Editorial é inspirada nas grandes revistas de moda.
          Ela utiliza tipografia refinada, layouts minimalistas e fotografias
          impactantes para transmitir elegância e exclusividade.
        </Text>
      </View>

      <View style={styles.div2}>
        <Text style={styles.titulo}>
          DESIGN MINIMALISTA
        </Text>

        <Text style={styles.texto}>
          O foco está na sofisticação através da simplicidade. Espaços em branco,
          alinhamentos precisos e poucos elementos visuais criam uma experiência
          premium e atemporal.
        </Text>
      </View>

      <View style={styles.div3}>
        <Text style={styles.titulo}>
          IDENTIDADE VISUAL
        </Text>

        <Text style={styles.texto}>
          Marcas de luxo utilizam cores neutras, fotografias editoriais e fontes
          elegantes para reforçar sua identidade. O objetivo é transmitir
          exclusividade e valor.
        </Text>
      </View>

      <View style={styles.botao}>
        <Button
          title="Voltar para Home"
          color="#111"
          onPress={() => router.push("/")}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F4EF",
    padding: 20,
  },

  logo: {
    fontSize: 42,
    textAlign: "center",
    letterSpacing: 8,
    color: "#111",
    marginTop: 20,
    marginBottom: 20,
    fontWeight: "300",
  },

  imagem: {
    width: "100%",
    height: 220,
    borderRadius: 4,
    marginBottom: 20,
  },

  div1: {
    marginBottom: 20,
  },

  div2: {
    marginBottom: 20,
  },

  div3: {
    marginBottom: 25,
  },

  titulo: {
    fontSize: 22,
    letterSpacing: 4,
    color: "#111",
    marginBottom: 8,
    fontWeight: "300",
  },

  texto: {
    fontSize: 15,
    color: "#555",
    lineHeight: 24,
    textAlign: "justify",
  },

  botao: {
    marginTop: 10,
  },
});