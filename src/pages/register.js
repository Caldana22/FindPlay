import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { UserContext } from '../contexts/UserContext'; // <-- Importe o Contexto

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const { setUserName } = useContext(UserContext); // <-- Use a função de atualizar o nome

  const handleRegister = () => {
    if (name.trim() !== '') {
      setUserName(name); // Salva o nome globalmente
    }
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0c0e12" />
      <Text style={styles.title}>Criar Conta</Text>
      <Text style={styles.subtitle}>Junte-se à maior comunidade gamer</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome de Usuário"
        placeholderTextColor="#6b7280"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        placeholderTextColor="#6b7280"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#6b7280"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>CADASTRAR</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.footerText}>
          Já tem uma conta? <Text style={styles.linkText}>Faça Login</Text>
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0c0e12', justifyContent: 'center', paddingHorizontal: 24 },
  title: { fontSize: 30, fontWeight: 'bold', color: '#ffffff', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#9ca3af', textAlign: 'center', marginBottom: 32 },
  input: { backgroundColor: '#161920', color: '#ffffff', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, marginBottom: 16, borderWidth: 1, borderColor: '#252932' },
  button: { backgroundColor: '#a3e635', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 10, marginBottom: 20 },
  buttonText: { color: '#0c0e12', fontWeight: 'bold', fontSize: 16 },
  footerText: { color: '#9ca3af', textAlign: 'center', fontSize: 14 },
  linkText: { color: '#a3e635', fontWeight: 'bold' },
});