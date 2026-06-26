import { View, Text, StyleSheet } from "react-native";

export default function SearchScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.heading}>Search</Text>

      <View style={styles.searchBoxMock}>

        <Text style={{ color: "#b3b3b3" }}>What do you want to listen to?</Text>
      </View>

      <Text style={styles.sectionTitle}>Browse all</Text>
      <View style={styles.grid}>

        <View style={[styles.box, { backgroundColor: "#E61E32" }]}>
          <Text style={styles.text}>Podcasts</Text>
        </View>

        <View style={[styles.box, { backgroundColor: "#1E3264" }]}>
          <Text style={styles.text}>Live Events</Text>
        </View>

        <View style={[styles.box, { backgroundColor: "#E8115B" }]}>
          <Text style={styles.text}>New Releases</Text>
        </View>

        <View style={[styles.box, { backgroundColor: "#148A08" }]}>
          <Text style={styles.text}>Hindi Music</Text>
        </View>

      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  heading: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },
  searchBoxMock: {
    backgroundColor: "white",
    width: "100%",
    padding: 12,
    borderRadius: 5,
    marginBottom: 20,
  },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    marginBottom: 10,
    fontWeight: "bold",
  },
  grid: {
    justifyContent: "space-between",
    flexDirection: "row",
    flexWrap: "wrap",
  },
  box: {
    padding: 20,
    borderRadius: 8,
    marginTop: 10,
    width: "48%",
    minHeight: 90,
    justifyContent: "flex-end",
  },
  text: { color: "white", fontWeight: "bold", fontSize: 15 },
});
