import { Alert, Image, ScrollView,  StyleSheet,Text,  TouchableOpacity,  View,
} from "react-native";

const filters = ["All", "Music", "Podcasts", "Audiobooks"];

const playlists = [
  { id: "1", title: "Liked Songs", image: "https://picsum.photos/seed/1/100" },
  { id: "2", title: "Chill Mix", image: "https://picsum.photos/seed/2/100" },
  { id: "3", title: "Top Hits", image: "https://picsum.photos/seed/3/100" },
  {
    id: "4",
    title: "This is Shreya Ghoshal",
    image: "https://picsum.photos/seed/4/100",
  },
];

const recentlyPlayed = [
  {
    id: "10",
    title: "Daily Mix 1",
    image: "https://picsum.photos/seed/10/100",
  },
  {
    id: "11",
    title: "Diary of the Wimpy Kid Audiobook",
    image: "https://picsum.photos/seed/11/100",
  },
];

const jumpBackIn = [
  {
    id: "12",
    title: "The Greatest Showman Soundtrack",
    image: "https://picsum.photos/seed/12/100",
  },
  {
    id: "13",
    title: "Tangled Soundtrack",
    image: "https://picsum.photos/seed/13/100",
  },
];

export default function Index() {
  return (
    <View style={{ flex: 1, backgroundColor: "#121212" }}>
      <ScrollView
      contentContainerStyle={{
        alignItems: "center",
         paddingVertical: 40,
        paddingBottom: 80,
}}
  >

 {/* Header */}
      <Text style={styles.heading}>Good Evening</Text>

{/* Filter Buttons */}
      <View style={styles.buttonRow}>
          {filters.map((filter, index) => (
      <TouchableOpacity
          key={filter}
          style={[styles.button, index === 0 && styles.buttonActive]}
     >
      <Text
        style={[
        styles.buttonText,
          index === 0 && styles.buttonTextActive,
              ]}
              >
      {filter}
       </Text>
      </TouchableOpacity>
          ))}
  </View>

{/* Playlists */}
    <Text style={styles.heading}>Your Playlists</Text>
    <View style={styles.grid}>
      {playlists.map((item) => (
    <View key={item.id} style={styles.box}>
        <Image source={{ uri: item.image }} style={styles.boxImage} />
         <Text style={styles.text}>{item.title}</Text>
    </View>
  ))}
        </View>

{/* Recently Played */}
    <Text style={styles.sectionTitle}>Recently Played</Text>
      {recentlyPlayed.map((item) => (
    <View key={item.id} style={styles.row}>
      <Image source={{ uri: item.image }} style={styles.rowImage} />
      <Text style={{ color: "white" }}>{item.title}</Text>
   </View>
        ))}

 {/* Jump Back In */}
    <Text style={styles.sectionTitle}>Jump Back In</Text>
      {jumpBackIn.map((item) => (
    <View key={item.id} style={styles.row}>
        <Image source={{ uri: item.image }} style={styles.rowImage} />
        <Text style={{ color: "white" }}>{item.title}</Text>
    </View>
  ))}

{/* Alert Button */}
    <TouchableOpacity
      style={styles.alertButton}
      onPress={() => Alert.alert("Alert Button pressed")}
        >
   <Text style={{ color: "#000", fontWeight: "bold" }}>Alert</Text>
      </TouchableOpacity>
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    marginTop: 20,
    width: "90%",
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: "90%",
    marginBottom: 15,
    gap: 8,
  },
  button: {
    backgroundColor: "#282828",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  buttonActive: {
    backgroundColor: "#1DB954",
  },
  buttonText: {
    color: "white",
  },
  buttonTextActive: {
    color: "black",
    fontWeight: "bold",
  },
  grid: {
    justifyContent: "space-between",
    width: "90%",
    flexDirection: "row",
    flexWrap: "wrap",
  },
  box: {
    backgroundColor: "#282828",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    width: "48%",
    alignItems: "center",
  },
  boxImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginBottom: 5,
  },
  text: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#282828",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
    width: "90%",
  },
  rowImage: {
    width: 45,
    height: 45,
    borderRadius: 6,
    marginRight: 10,
  },
  alertButton: {
    marginTop: 30,
    backgroundColor: "#1DB954",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 15,
    paddingBottom: 25,
    backgroundColor: "#1A1A1A",
  },
});