import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from "react-native";

export default function Pagina16() {
  return (
    <ImageBackground 
      source={{ uri: "https://t.ctcdn.com.br/6DNh978aj2zCtfFiWUz_GKs3ppE=/900x675/smart/i564146.jpeg" }}
      style={styles.fundoOceano}
      imageStyle={styles.imgFundo}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.tituloEstilo}>Marine Exploration</Text>

        {/* Div 1: Perfil */}
        <View style={styles.div1}>
          <View style={styles.avatarSimulado} />
          <View>
            <Text style={styles.txtSecundario}>Bem-vindo de volta,</Text>
            <Text style={styles.txtPrincipal}>Isadora</Text>
          </View>
        </View>

        {/* Div 2: Card de Destaque */}
        <View style={styles.div2}>
          <View style={styles.miniBanner}>
            <Text style={styles.emojiGrande}>🤿</Text>
          </View>
          <View style={styles.caixaTexto}>
            <Text style={styles.txtCardTitulo}>Exploração Submarina</Text>
            <Text style={styles.txtCardSub}>Design personalizado para editores de vídeo com foco na vida marinha.</Text>
          </View>
        </View>

        {/* Div 3: Lista de Projetos */}
        <View style={styles.div3}>
          <Text style={styles.txtSubtituloSection}>Meus Projetos</Text>
          
          <View style={styles.linhaProjeto}>
            <Text style={styles.txtItem}>• Projeto Arraia Manta</Text>
            <Text style={styles.txtTag}>45MB</Text>
          </View>

          <View style={styles.linhaProjeto}>
            <Text style={styles.txtItem}>• Recife de Corais HD</Text>
            <Text style={styles.txtTag}>12MB</Text>
          </View>
        </View>

        {/* Div 4: Barra de Menus Flutuante */}
        <View style={styles.div4}>
          <View style={styles.circuloBotao}><Text style={styles.txtIcon}>🏠</Text></View>
          <View style={styles.circuloBotao}><Text style={styles.txtIcon}>🔍</Text></View>
          <View style={[styles.circuloBotao, styles.btnPrincipalAccent]}><Text style={styles.txtIcon}>+</Text></View>
          <View style={styles.circuloBotao}><Text style={styles.txtIcon}>🔔</Text></View>
        </View>

        {/* Div 5: Botão Home */}
        <View style={styles.div5}>
          <TouchableOpacity style={styles.botaoCiano} onPress={() => router.push("/")}>
            <Text style={styles.txtBotao}>Voltar para Home</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundoOceano: {
    flex: 1,
    backgroundColor: "#020f24",
  },
  imgFundo: {
    resizeMode: "cover",
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
    gap: 20,
  },
  tituloEstilo: {
    color: "#00E5FF", 
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 10,
    textShadowColor: "rgba(0, 0, 0, 0.6)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  div1: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(10, 30, 61, 0.75)", // Vidro translúcido escuro
    padding: 15,
    borderRadius: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: "rgba(25, 57, 97, 0.5)",
  },
  avatarSimulado: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#2979FF", 
  },
  txtSecundario: {
    color: "#B3E5FC", 
    fontSize: 12,
  },
  txtPrincipal: {
    color: "#E3F2FD", 
    fontSize: 16,
    fontWeight: "bold",
  },
  div2: {
    backgroundColor: "rgba(10, 30, 61, 0.75)",
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(25, 57, 97, 0.5)",
  },
  miniBanner: {
    height: 140,
    backgroundColor: "rgba(13, 43, 69, 0.6)", 
    justifyContent: "center",
    alignItems: "center",
  },
  emojiGrande: {
    fontSize: 40,
  },
  caixaTexto: {
    padding: 16,
  },
  txtCardTitulo: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },
  txtCardSub: {
    color: "#90CAF9", 
    fontSize: 13,
    lineHeight: 18,
  },
  div3: {
    backgroundColor: "rgba(10, 30, 61, 0.75)",
    padding: 16,
    borderRadius: 20,
    gap: 12,
    borderWidth: 1,
    borderColor: "rgba(25, 57, 97, 0.5)",
  },
  txtSubtituloSection: {
    color: "#00E5FF", 
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 4,
  },
  linhaProjeto: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(21, 49, 91, 0.8)", 
    padding: 12,
    borderRadius: 12,
  },
  txtItem: {
    color: "#E3F2FD",
    fontSize: 14,
  },
  txtTag: {
    color: "#00E5FF",
    fontSize: 11,
    fontWeight: "bold",
    backgroundColor: "rgba(0, 229, 255, 0.2)", 
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  div4: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "rgba(5, 22, 46, 0.85)", 
    paddingVertical: 12,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(25, 57, 97, 0.5)",
    marginTop: 10,
  },
  circuloBotao: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#15315b",
    justifyContent: "center",
    alignItems: "center",
  },
  btnPrincipalAccent: {
    backgroundColor: "#00E5FF", 
  },
  txtIcon: {
    fontSize: 16,
    color: "#E3F2FD",
  },
  div5: {
    marginTop: 10,
    marginBottom: 30,
  },
  botaoCiano: {
    backgroundColor: "#2979FF", 
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  txtBotao: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
