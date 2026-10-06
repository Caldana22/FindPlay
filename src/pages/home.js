import React from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { styles } from './home.styles';

const reviewsData = [
  {
    id: '1',
    user: 'Felipe',
    game: 'Sekiro Shadows Die Twice',
    review: 'Sekiro é um jogo muito divertido e desafiador. O combate é rápido e satisfatório, e os chefes são incríveis. Pode ser difícil no começo, mas vale a pena aprender e evoluir.',
    rating: 5,
  },
  {
    id: '2',
    user: 'Mateus',
    game: 'Uncharted 4',
    review: 'Uncharted 4 é um jogo bonito, mas achei a história um pouco cansativa e o ritmo lento em várias partes. A jogabilidade também não traz tantas novidades.',
    rating: 3,
  },
  {
    id: '3',
    user: 'Ricardo',
    game: 'The Last of Us II',
    review: 'The Last of Us Part II é um jogo muito emocionante, com uma história marcante e gráficos incríveis. Os personagens são bem desenvolvidos e a jogabilidade é muito boa.',
    rating: 4,
  },
];

export default function HomeScreen() {
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={styles.star}>
          {i <= rating ? '★' : '☆'}
        </Text>
      );
    }
    return <View style={styles.starsContainer}>{stars}</View>;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0c0e12" />
      <Text style={styles.headerTitle}>Avaliações Recentes</Text>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {reviewsData.map((item) => (
          <View key={item.id} style={styles.reviewCard}>
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <Text style={styles.avatarIcon}>👤</Text>
              </View>
              <View style={styles.userTextContainer}>
                <Text style={styles.userName}>{item.user}</Text>
                <Text style={styles.gameTitle}>{item.game}</Text>
              </View>
            </View>

            <Text style={styles.reviewText}>{item.review}</Text>

            {renderStars(item.rating)}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}