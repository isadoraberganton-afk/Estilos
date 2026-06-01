import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from "react-native";

export default function Pagina14() {
  return (
    <ImageBackground 
      source={{ uri: "https://t3.ftcdn.net/jpg/02/86/00/74/240_F_286007467_y0wlFg98rjksxOBTXUCFOU5SXIw1bX5Q.jpg" }}
      style={styles.fundoDoodle}
      imageStyle={styles.imgFundo}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.tituloEstilo}>✦ DOODLE ART STYLE ✦</Text>
        
        <View style={styles.linhaRabiscos}>
          <Text style={styles.txtDoodle}>〰〰〰</Text>
          <Text style={styles.txtDoodle}>🌀</Text>
          <Text style={styles.txtDoodle}>〰〰〰</Text>
        </View>

        <View style={styles.grid}>
          
          <View style={styles.div1}>
            <Text style={styles.emojiG}>★</Text>
            <Text style={styles.txtG}>RABISCOS &amp; IDEIAS</Text>
            <Text style={styles.txtP}>Formas orgânicas, traços livres e expressões abstratas diretamente no papel.</Text>
          </View>

          <View style={styles.linhaCards}>
            
            <View style={styles.div2}>
              <Text style={styles.emojiM}>✨</Text>
              <Text style={styles.txtCard}>CRIATIVIDADE</Text>
            </View>

            <View style={styles.div3}>
              <Text style={styles.emojiM}>🎨</Text>
              <Text style={styles.txtCard}>ESTILO LIVRE</Text>
            </View>

          </View>

          <View style={styles.div4}>
            <Text style={styles.txtG}>✦ INSIGHTS ✦</Text>
            <Text style={styles.txtLista}>◦ Linhas pretas grossas</Text>
            <Text style={styles.txtLista}>◦ Elementos abstratos</Text>
            <Text style={styles.txtLista}>◦ Padrões repetitivos</Text>
          </View>

        </View>

        <View style={styles.div5}>
          <TouchableOpacity style={styles.botaoDoodle} onPress={() => router.push("/")}>
            <Text style={styles.txtBotao}>[ VOLTAR PARA HOME ]</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundoDoodle: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  imgFundo: {
    resizeMode: "repeat",
    opacity: 0.15,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  tituloEstilo: {
    color: "#000000",
    fontSize: 26,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 1,
  },
  linhaRabiscos: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    marginVertical: 15,
  },
  txtDoodle: {
    fontSize: 20,
    color: "#000000",
    fontWeight: "bold",
  },
  grid: {
    gap: 20,
    marginVertical: 10,
  },
  div1: {
    backgroundColor: "#FFFFFF",
    borderWidth: 4,
    borderColor: "#000000",
    padding: 20,
    borderRadius: 4,
  },
  linhaCards: {
    flexDirection: "row",
    gap: 16,
  },
  div2: {
    flex: 1.2, 
    backgroundColor: "#FFFFFF",
    borderWidth: 4,
    borderColor: "#000000",
    padding: 16,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  div3: {
    flex: 1, 
    backgroundColor: "#FFFFFF",
    borderWidth: 4,
    borderColor: "#000000",
    padding: 16,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  div4: {
    backgroundColor: "#FFFFFF",
    borderWidth: 4,
    borderColor: "#000000",
    padding: 20,
    borderRadius: 4,
  },
  div5: {
    marginTop: 25,
    marginBottom: 20,
  },
  emojiG: {
    fontSize: 32,
    color: "#000000",
    marginBottom: 10,
    fontWeight: "bold",
  },
  emojiM: {
    fontSize: 24,
    color: "#000000",
    marginBottom: 8,
  },
  txtG: {
    fontSize: 18,
    fontWeight: "900",
    color: "#000000",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  txtP: {
    fontSize: 14,
    color: "#000000",
    lineHeight: 20,
    fontWeight: "600",
  },
  txtCard: {
    fontSize: 12,
    fontWeight: "900",
    color: "#000000",
    textAlign: "center",
  },
  txtLista: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 6,
  },
  botaoDoodle: {
    backgroundColor: "#000000",
    paddingVertical: 16,
    borderRadius: 4,
    alignItems: "center",
  },
  txtBotao: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 1,
  },
});
