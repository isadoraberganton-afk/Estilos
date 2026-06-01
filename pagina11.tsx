import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from "react-native";

export default function Pagina11() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      <View style={styles.div1}>
        <Text style={styles.tag}>EDIÇÃO Nº 04 / ENTREVISTA</Text>
        <Text style={styles.tituloG}>Editorial Design ui</Text>
        <View style={styles.linha} />
      </View>

      <View style={styles.div2}>
        <Image 
          source={{ uri: "https://www.amorporlivros.com.br/wp-content/uploads/livros-populares-2021.jpg" }} 
          style={styles.imgG}
        />
        <View style={styles.conteudo}>
          <Text style={styles.categoria}> se destacaram nos ultimos anos</Text>
          <Text style={styles.subtitulo}>
            livros em destaque, exclusivamente aos melhores escritores do mercado atual.
          </Text>
          <TouchableOpacity style={styles.btnPreto}>
            <Text style={styles.txtBtnPreto}>Ouvir — 3:42</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.secao}>Mais séries</Text>
      
      <View style={styles.grid}>
        
        <TouchableOpacity style={styles.div3}>
          <Image 
            source={{ uri: "https://mid-noticias.curitiba.pr.gov.br/2015/capa/00166144.jpg" }} 
            style={styles.imgP}
          />
          <View style={styles.badge} />
          <Text style={styles.txtMini}>O Poder do Design</Text>
          <Text style={styles.autor}>Alunos de pintura das regionais expõem no Centro de Criatividade</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.div4}>
          <Image 
            source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGtVh-geOioLcbK03eFHQgpBS3Eqr-VOlLPQ&s" }} 
            style={styles.imgP}
          />
          <View style={[styles.badge, { backgroundColor: "#FF8A65" }]} />
          <Text style={styles.txtMini}>Obra cheia de vida</Text>
          <Text style={styles.autor}>Por Vivienne Westwood</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity style={styles.botao} onPress={() => router.push("/")}>
        <Text style={styles.textoBotao}>Voltar para Home</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F6F0", 
    paddingHorizontal: 24,
  },
  div1: {
    marginTop: 60,
    marginBottom: 30,
  },
  div2: {
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    marginBottom: 35,
    borderWidth: 1,
    borderColor: "#EAEAEA",
  },
  div3: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderWidth: 1,
    borderColor: "#EAEAEA",
  },
  div4: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderWidth: 1,
    borderColor: "#EAEAEA",
  },
  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 40,
  },
  conteudo: {
    padding: 20,
   
  },
  linha: {
    height: 1,
    backgroundColor: "#111111",
    marginTop: 15,
    width: "100%",
  },
  badge: {
    height: 4,
    backgroundColor: "#7B4DFF",
    marginTop: 10,
    marginBottom: 8,
    width: "30%",
  },
  imgG: {
    width: "100%",
    height: 450,
    resizeMode: "cover",
  },
  imgP: {
    width: "100%",
    height: 250,
    resizeMode: "cover",
    backgroundColor: "#EEEEEE",
  },
  tag: {
    fontSize: 11,
    fontWeight: "700",
    color: "#7A7A7A",
    letterSpacing: 2,
    marginBottom: 8,
  },
  tituloG: {
    fontSize: 54,
    fontFamily: "serif",
    fontWeight: "900",
    color: "#111111",
    lineHeight: 56,
  },
  categoria: {
    fontSize: 11,
    fontWeight: "800",
    color: "#E05A47",
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 18,
    fontFamily: "serif",
    color: "#222222",
    lineHeight: 26,
    marginBottom: 20,
  },
  secao: {
    fontSize: 22,
    fontFamily: "serif",
    fontWeight: "700",
    color: "#111111",
    marginBottom: 20,
  },
  txtMini: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111111",
    lineHeight: 18,
    marginBottom: 4,
  },
  autor: {
    fontSize: 11,
    color: "#7A7A7A",
  },
  btnPreto: {
    backgroundColor: "#111111",
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignSelf: "flex-start",
  },
  txtBtnPreto: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  botao: {
    backgroundColor: "brown",
    borderWidth: 1,
    borderColor: "#050101",
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 50,
  },
  textoBotao: {
    color: "#f1e1c2",
    fontWeight: "700",
    fontSize: 14,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
