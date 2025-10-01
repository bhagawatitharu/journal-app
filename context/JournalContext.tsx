import React, { createContext, useState, useContext, ReactNode } from "react";

type Entry = { id: string; title: string; content: string };

type JournalContextType = {
  entries: Entry[];
  addEntry: (title: string, content: string) => void;
  deleteEntry: (id: string) => void;
  editEntry: (id: string, title: string, content: string) => void;
};

const JournalContext = createContext<JournalContextType | undefined>(undefined);

export function JournalProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([]);

  const addEntry = (title: string, content: string) => {
    const newEntry: Entry = {
      id: Date.now().toString(),
      title,
      content,
    };
    setEntries((prev) => [newEntry, ...prev]);
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const editEntry = (id: string, title: string, content: string) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, title, content } : e))
    );
  };

  return (
    <JournalContext.Provider value={{ entries, addEntry, deleteEntry, editEntry }}>
      {children}
    </JournalContext.Provider>
  );
}

export function useJournal() {
  const ctx = useContext(JournalContext);
  if (!ctx) throw new Error("useJournal must be inside JournalProvider");
  return ctx;
}
