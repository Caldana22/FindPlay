import React from 'react';
import { View, Text, ImageBackground, ScrollView, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import styles from './home.styles';

export default function Home() {
  const route = useRoute();
  const navigation = useNavigation();
  const { username } = route.params || { username: 'Gamer' };

  return (
    <ImageBackground 
      source={require('../../assets/fundoEntrada.png')} 
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Cabeçalho */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Bem-vindo,</Text>
          <Text style={styles.userNameText}>{username} 🎮</Text>
        </View>

        {/* Card: O que é o FindPlay */}
        <View style={styles.card}>
          <Text style={styles.cardBadge}>COMUNIDADE</Text>
          <Text style={styles.cardTitle}>O Hub Definitivo do Gamer</Text>
          <Text style={styles.cardDescription}>
            No FindPlay você encontra opiniões sinceras de outros jogadores, compartilha suas notas e descobre se aquele jogo realmente vale o seu tempo.
          </Text>
        </View>

        {/* Card: Opiniões em Destaque */}
        <Text style={styles.sectionTitle}>Opiniões Recentes</Text>

        <View style={styles.cardGame}>
          <View style={styles.gameHeader}>
            <Text style={styles.gameTitle}>God of War Ragnarök</Text>
            <Text style={styles.rating}>★ 4.9/5</Text>
          </View>
          <Text style={styles.author}>por @KratosFan99</Text>
          <Text style={styles.reviewText}>
            "História incrível e gráficos impecáveis! A jogabilidade evoluiu muito desde o anterior."
          </Text>
        </View>

        <View style={styles.cardGame}>
          <View style={styles.gameHeader}>
            <Text style={styles.gameTitle}>Elden Ring</Text>
            <Text style={styles.rating}>★ 5.0/5</Text>
          </View>
          <Text style={styles.author}>por @Tarnished_One</Text>
          <Text style={styles.reviewText}>
            "Desafiador e viciante. Um dos melhores mundos abertos já criados na história dos games."
          </Text>
        </View>

        <View style={styles.cardGame}>
          <View style={styles.gameHeader}>
            <Text style={styles.gameTitle}>GTA VI</Text>
            <Text style={styles.rating}>🔥 Em breve</Text>
          </View>
          <Text style={styles.author}>por @FindPlayNews</Text>
          <Text style={styles.reviewText}>
            "A comunidade está em peso aguardando as primeiras avaliações assim que for lançado!"
          </Text>
        </View>

        {/* Botão de Nova Avaliação */}
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>+ Deixar uma Opinião</Text>
        </TouchableOpacity>

        {/* Botão de Sair */}
        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>

      </ScrollView>
    </ImageBackground>
  );
}