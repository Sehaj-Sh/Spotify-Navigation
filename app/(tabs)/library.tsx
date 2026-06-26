import { View, Text, StyleSheet, Image } from "react-native";

const playlists = [
  {
    id: "1",
    title: "Liked Songs",
    image: "https://picsum.photos/seed/1/100",
  },
  {
    id: "2",
    title: "Chill Mix",
    image: "https://picsum.photos/seed/2/100",
  },
  {
    id: "3",
    title: "Top Hits",
    image: "https://picsum.photos/seed/3/100",
  },
];

export default function LibraryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Library</Text>

      {playlists.map((item) => (
        <View key={item.id} style={styles.row}>
          <Image source={{ uri: item.image }} style={styles.rowImage} />

          <View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>Playlist • Sehaj</Text>
          </View>
        </View>
      ))}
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

  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#282828",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
    width: "100%",
  },

  rowImage: {
    width: 50,
    height: 50,
    borderRadius: 50,
    marginRight: 15,
  },

  title: {
    color: "white",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#B3B3B3",
    fontSize: 12,
  },
});