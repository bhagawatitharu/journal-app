import { useState } from "react";
import { View, Text, StyleSheet, TextInput, Button } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useJournal } from "@/context/JournalContext";

export default function EntryDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { entries, editEntry, deleteEntry } = useJournal();
  const router = useRouter();

  const entry = entries.find((e) => e.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(entry?.title || "");
  const [content, setContent] = useState(entry?.content || "");

  if (!entry) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Entry not found ❌</Text>
      </View>
    );
  }

  const handleSaveEdit = () => {
    editEntry(entry.id, title, content);
    setIsEditing(false);
  };

  const handleDelete = () => {
    deleteEntry(entry.id);
    router.push("/"); // go back to Home
  };

  return (
    <View style={styles.container}>
      {isEditing ? (
        <>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={[styles.input, { height: 100 }]}
            value={content}
            onChangeText={setContent}
            multiline
          />
          <Button title="Save" onPress={handleSaveEdit} />
          <Button title="Cancel" onPress={() => setIsEditing(false)} />
        </>
      ) : (
        <>
          <Text style={styles.heading}>{entry.title}</Text>
          <Text style={styles.content}>{entry.content}</Text>
          <Button title="Edit" onPress={() => setIsEditing(true)} />
          <Button title="Delete" onPress={handleDelete} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  content: { fontSize: 16, lineHeight: 22, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
  },
});
