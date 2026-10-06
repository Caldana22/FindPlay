import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView, StatusBar } from 'react-native';
import { styles } from './welcome.styles';
import { UserContext } from '../contexts/UserContext.js'; // <-- Importe o Contexto

export default function WelcomeScreen({ navigation }) {
  const { userName } = useContext(UserContext); // <-- Pegue o nome salvo

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0c0e12" />
      
      {/* Exibe o nome dinâmico */}
      <Text style={styles.headerTitle}>Bem Vindo, {userName} 👾</Text>

      <View style={styles.mainCard}>
        <Text style={styles.cardTitle}>DESCUBRA O PRÓXIMO MUNDO!</Text>
        <Text style={styles.cardSubtitle}>Explore novos títulos e avaliações</Text>
        
        <TouchableOpacity 
          style={styles.buttonPrimary}
          onPress={() => navigation.navigate('Catálogo')}
        >
          <Text style={styles.buttonText}>VER JOGOS DO MOMENTO</Text>
        </TouchableOpacity>

        <Image source={{ uri: 'https://i.ibb.co/6P0Tf0s/john-marston.png' }} style={styles.heroImage} />
      </View>

      <View style={styles.communityCard}>
        <Text style={styles.communityTitle}>Comunidade:</Text>
        <Text style={styles.communityText}>
          No FindPlay você encontra opiniões sinceras de outros jogadores, compartilha suas notas e descobre se aquele jogo realmente vale o seu tempo.
        </Text>
      </View>
    </SafeAreaView>
  );
}