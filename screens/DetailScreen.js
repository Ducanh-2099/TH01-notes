import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import Header from '../components/Header';
import Button from '../components/Button';

export default function DetailScreen({ note, onBack, onEdit }) {
  if (!note) return null;

  return (
    <ScrollView style={styles.container}>
      <Header title="NOTE DETAIL" />

      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.content}>{note.content}</Text>

      <Button title="EDIT NOTE" onPress={onEdit} />
      <Button title="BACK TO NOTES" onPress={onBack} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 45,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 25,
    color: '#000',
  },
  content: {
    fontSize: 16,
    lineHeight: 26,
    marginVertical: 20,
    color: '#444',
  },
});
