import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './login.styles';

export default function Login() {
  const navigation = useNavigation();
  const [userName, setUserName] = useState('');

  const handleLogin = () => {
    // Redireciona para a tela Home passando o nome informado (ou 'Gamer' como padrão)
    navigation.navigate('Home', { username: userName || 'Gamer' });
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>👤</Text>
      </View>
      <Text style={styles.title}>Usuário</Text>

      <TextInput 
        style={styles.input} 
        placeholder="User:" 
        placeholderTextColor="#A0A0A0"
        value={userName}
        onChangeText={setUserName}
      />
      <TextInput 
        style={styles.input} 
        placeholder="Senha:" 
        placeholderTextColor="#A0A0A0"
        secureTextEntry={true} 
      />

      <TouchableOpacity style={styles.checkboxContainer}>
        <View style={styles.checkbox} />
        <Text style={styles.checkboxText}>Salve nesse dispositivo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('ResetPassword')}>
        <Text style={styles.linkText}>Esqueceu a senha?</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')} style={{marginTop: 20}}>
        <Text style={styles.linkText}>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}