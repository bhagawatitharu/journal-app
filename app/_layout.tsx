import { Stack } from "expo-router";
import { JournalProvider } from "@/context/JournalContext";

export default function RootLayout() {
  return (
    <JournalProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="entry/[id]" options={{ title: "Entry Detail" }} />
      </Stack>
    </JournalProvider>
  );
}
