import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native'; 
import styles from './login.styles'; 

export default function Register() {
  const navigation = useNavigation(); 

  return (
    <View style={styles.container}>
      
      <TouchableOpacity 
        style={styles.closeButton} 
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.closeButtonText}>✕</Text>
      </TouchableOpacity>

      <Text style={[styles.title, { marginBottom: 30 }]}>Criar Conta</Text>

      <TextInput style={styles.input} placeholder="Email:" placeholderTextColor="#A0A0A0" />
      <TextInput style={styles.input} placeholder="User:" placeholderTextColor="#A0A0A0" />
      <TextInput style={styles.input} placeholder="Senha:" placeholderTextColor="#A0A0A0" secureTextEntry={true} />

      <TouchableOpacity 
        style={[styles.button, { marginTop: 20 }]}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}