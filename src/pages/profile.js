import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { styles } from './profile.styles';
import { UserContext } from '../contexts/UserContext'; // <-- Importe o Contexto

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState('avaliacoes');
  const { userName } = useContext(UserContext); // <-- Pegue o nome salvo

  // ... (mantenha os arrays de userReviews, wishlist e a função renderStars iguais) ...
  const userReviews = [
    { id: '1', game: 'Alan Wake 2', status: 'ZERADO', review: 'Terror autoral, fotografia absurda...', rating: 5 },
    { id: '2', game: 'Sea of Stars', status: 'JOGANDO', review: 'Combate gostoso e pixel art...', rating: 4 },
  ];
  const wishlist = [{ id: '1', title: 'Death Stranding 2' }, { id: '2', title: 'Hollow Knight Silksong' }, { id: '3', title: 'Fable' }];

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(<Text key={i} style={styles.starIcon}>{i <= rating ? '★' : '☆'}</Text>);
    }
    return <View style={styles.starsRow}>{stars}</View>;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0c0e12" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.headerTitle}>Meu perfil</Text>

        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarImage}>
              <Text style={{ fontSize: 30 }}>👩‍🚀</Text>
            </View>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>NÍVEL 43</Text>
            </View>
          </View>

          <View style={styles.profileInfo}>
            {/* Aplica o nome dinâmico aqui */}
            <Text style={styles.username}>{userName}</Text> 
            <Text style={styles.userTag}>@jogador • Brasil</Text>
            <Text style={styles.bio}>
              Explorador(a) de mundos estranhos, chefes impossíveis e narrativas que ficam.
            </Text>
          </View>
        </View>
        
        {/* ... (resto do código de estatísticas, abas, e cards do perfil continua igual) ... */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}><Text style={styles.statNumber}>128</Text><Text style={styles.statLabel}>Avaliados</Text></View>
          <View style={[styles.statItem, styles.statBorder]}><Text style={styles.statNumber}>76</Text><Text style={styles.statLabel}>Zerados</Text></View>
          <View style={styles.statItem}><Text style={styles.statNumber}>1.840h</Text><Text style={styles.statLabel}>Estimadas</Text></View>
        </View>

        <View style={styles.tabsContainer}>
          <TouchableOpacity style={[styles.tabButton, activeTab === 'avaliacoes' && styles.tabButtonActive]} onPress={() => setActiveTab('avaliacoes')}>
            <Text style={[styles.tabText, activeTab === 'avaliacoes' && styles.tabTextActive]}>Minhas avaliações</Text>
          </TouchableOpacity>
        </View>

        {userReviews.map((item) => (
          <View key={item.id} style={styles.reviewCard}>
            <View style={styles.reviewCardHeader}>
              <Text style={styles.reviewGameTitle}>{item.game}</Text>
              <Text style={styles.statusBadge}>{item.status}</Text>
            </View>
            <Text style={styles.reviewSnippet}>{item.review}</Text>
            {renderStars(item.rating)}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}