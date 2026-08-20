import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './welcome.styles';

export default function Welcome() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FindPlay</Text>
      <Text style={styles.subtitle}>Avalie seus jogos</Text>
      
      {/* Insira a imagem do controle aqui */}
      <Image 
        source={require('../../assets/Fundo mobile.jpg')} 
        style={styles.image} 
        resizeMode="contain"
      />

      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Começar</Text>
      </TouchableOpacity>
    </View>
  );
}