import React, { useState, useEffect } from 'react';
import {
  View, TextInput, StyleSheet, ScrollView
} from 'react-native';

import Header from '../components/Header';
import Button from '../components/Button';

export default function FormScreen({ note, onSave, onBack }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    setTitle(note?.title || '');
    setContent(note?.content || '');
  }, [note]);

  function handleSave() {
    if (!title.trim() || !content.trim()) {
      alert('Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    onSave(title.trim(), content.trim());
  }

  return (
    <ScrollView style={styles.container}>
      <Header title={note ? 'EDIT NOTE' : 'NEW NOTE'} />

      <TextInput
        style={styles.input}
        placeholder="NOTE TITLE"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.content]}
        placeholder="NOTE CONTENT"
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
      />

      <Button title="SAVE NOTE" onPress={handleSave} />
      <Button title="CANCEL" onPress={onBack} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 45,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 15,
    marginTop: 18,
    fontSize: 16,
  },
  content: {
    height: 180,
  },
});
