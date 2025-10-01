import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { useJournal } from "@/context/JournalContext";

export default function Home() {
  const { entries, deleteEntry } = useJournal();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📔 My Journal</Text>

      {entries.length === 0 ? (
        <Text style={{ marginVertical: 20 }}>No entries yet. Add one!</Text>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.entryRow}>
              <Link href={`/entry/${item.id}`} style={styles.entry}>
                {item.title}
              </Link>
              <Button title="❌" onPress={() => deleteEntry(item.id)} />
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  entryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
  entry: { fontSize: 18, color: "blue" },
});
