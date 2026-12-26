import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';

import Header from '../components/Header';
import Button from '../components/Button';
import NoteCard from '../components/NoteCard';

export default function HomeScreen({ notes, onAdd, onSelect }) {
  return (
    <View style={styles.container}>
      <Header title="MY NOTES" />

      <Button title="+ NEW NOTE" onPress={onAdd} />

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => onSelect(item)}
          />
        )}
        ListEmptyComponent={() => null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 45,
  },
});
