import { useState, useCallback } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useJournal } from "@/context/JournalContext";
import { useFocusEffect } from "@react-navigation/native";

export default function AddEntry() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const router = useRouter();
  const { addEntry } = useJournal();

  useFocusEffect(
    useCallback(() => {
      setTitle("");
      setContent("");
    }, [])
  );

  const handleSave = () => {
    if (!title.trim()) return;
    addEntry(title, content);
    router.push("/"); // back to Home
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>✍️ Add New Entry</Text>

      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Write something..."
        value={content}
        onChangeText={setContent}
        multiline
      />

      <Button title="Save Entry" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
  },
});
