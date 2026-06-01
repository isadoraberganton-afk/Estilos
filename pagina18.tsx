import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function Pagina18() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      
      {/* Div 1: Círculo Central Preto com Título */}
      <View style={styles.div1}>
        <Text style={styles.txtGiga}>FOOD</Text>
        <Text style={styles.txtFesti}>FESTI</Text>
        <Text style={styles.txtGiga}>VAL</Text>
      </View>

      {/* Linha com dois círculos menores lado a lado */}
      <View style={styles.linhaCirculos}>
        
        {/* Div 2: Círculo Terracota / Laranja com o Nome do Estilo */}
        <View style={styles.div2}>
          <Text style={styles.txtCirculoP}>ANTI-</Text>
          <Text style={styles.txtCirculoP}>DESIGN</Text>
        </View>

        {/* Div 3: Círculo Rosa Choque com Pontos Azuis */}
        <View style={styles.div3}>
          <View style={styles.gradePontos}>
            <View style={styles.pontoAzul} />
            <View style={styles.pontoAzul} />
          </View>
          <View style={styles.gradePontos}>
            <View style={styles.pontoAzul} />
            <View style={styles.pontoAzul} />
          </View>
        </View>

      </View>

      {/* Div 4: Bloco Oval em Verde Menta para o Texto */}
      <View style={styles.div4}>
        <Text style={styles.txtManifesto}>
          GASTRONOMIA SEM REGRAS. O DESIGN ENCONTRA A CULINÁRIA DE RUA EM UM FORMATO DESCONSTRUÍDO.
        </Text>
      </View>

      {/* Div 5: Botão Bem Comprido de Saída */}
      <View style={styles.div5}>
        <TouchableOpacity style={styles.botaoAnti} onPress={() => router.push("/")}>
          <Text style={styles.txtBotao}>Voltar para Home</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FCE4EC", 
  },
  content: {
    padding: 20,
    paddingTop: 50,
    gap: 30, 
    alignItems: "center", 
  },
  div1: {
    width: 220,
    height: 220,
    borderRadius: 110, 
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FF4081",
  },
  txtGiga: {
    fontSize: 44,
    fontWeight: "900",
    color: "#FFFFFF",
    lineHeight: 46,
    letterSpacing: -1,
    textTransform: "uppercase",
  },
  txtFesti: {
    fontSize: 44,
    fontWeight: "900",
    color: "#3F51B5", 
    lineHeight: 46,
    textTransform: "uppercase",
  },
  linhaCirculos: {
    flexDirection: "row",
    gap: 20,
    justifyContent: "center",
    width: "100%",
  },
  div2: {
    width: 150,
    height: 150,
    borderRadius: 75, 
    backgroundColor: "#E65100", 
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000000",
    transform: [{ rotate: "-10deg" }],
  },
  txtCirculoP: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 18, 
    fontFamily: "monospace",
    textAlign: "center",
  },
  div3: {
    width: 150,
    height: 150,
    borderRadius: 75, 
    backgroundColor: "#FF4081", 
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000000",
  },
  gradePontos: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  pontoAzul: {
    width: 20, 
    height: 20, 
    borderRadius: 10, 
    backgroundColor: "#3F51B5", 
  },
  div4: {
    width: "100%",
    paddingVertical: 30,
    paddingHorizontal: 24,
    borderRadius: 50, 
    backgroundColor: "#69F0AE", 
    borderWidth: 3,
    borderColor: "#000000",
  },
  txtManifesto: {
    color: "#111111",
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 20,
  },
  
  // Div 5: Ocupa a largura total disponível da tela
  div5: {
    width: "100%",
    marginBottom: 40,
  },
  // Botão modificado para formato de pílula horizontal bem comprido
  botaoAnti: {
    width: "100%",
    paddingVertical: 18,
    borderRadius: 40, 
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#69F0AE",
  },
  txtBotao: {
    color: "#69F0AE", 
    fontSize: 16, 
    fontWeight: "900",
  },
});
