import React, { useState } from 'react';
import { ImageBackground, StyleSheet, Text, Button, FlatList, View, TouchableOpacity } from 'react-native';

const image = { uri: 'https://legacy.reactjs.org/logo-og.png' };

const data = [
  { id: '1', nome: 'Maria Elizabete' },
  { id: '2', nome: 'Maria Vitória' },
  { id: '3', nome: 'Alexia Alves' },
  { id: '4', nome: 'Cecília' },
  { id: '5', nome: 'Júlio' },
];

export default function App() {
  const [clicado, setClicado] = useState(false);

  const Item = ({ nome }: { nome: string }) => (
    <View style={styles.item}>
      <Text style={styles.titulo}>{nome}</Text>
    </View>
  );

  return (
    <ImageBackground source={image} style={styles.image}>
      <View style={styles.container}>
        <Text style={styles.header}>Lista de Amigos</Text>
        
        <FlatList
          data={data}
          renderItem={({ item }) => <Item nome={item.nome} />}
          keyExtractor={(item) => item.id}
        />

        <TouchableOpacity
          style={[
            styles.botao,
            { backgroundColor: clicado ? '#4caf50' : '#2196f3' }, 
          ]}
          onPress={() => setClicado(!clicado)}
        >
          <Text style={styles.textoBotao}>
            {clicado ? 'Você curtiu!' : 'Clique Aqui se curtiu'}
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
  },
  titulo: {
    fontSize: 18,
  },
  botao: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
