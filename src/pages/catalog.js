import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { styles } from './catalog.styles';

export default function CatalogScreen() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'RPG', 'Ação', 'Indie', 'Terror'];
  const filters = ['Nota 4+', 'PC + PS5', 'Popularidade ▾', 'A-Z'];

  const topRated = [
    { id: '1', title: "Baldur's Gate 3", badge: '#1 DA SEMANA', platform: 'RPG • PC / PS5', rating: '4,9' },
    { id: '2', title: 'Hades II', badge: 'EM ALTA', platform: 'Roguelike • PC', rating: '4,8' },
  ];

  const newReleases = [
    { id: '3', title: 'Clair Obscur', badge: 'NOVO', platform: 'RPG • PS5 / Xbox', rating: '4,7' },
    { id: '4', title: 'Split Fiction', badge: 'NOVO', platform: 'Co-op • Multi', rating: '4,6' },
  ];

  const indieHits = [
    { id: '5', title: 'Animal Well', badge: 'CULT', platform: 'Puzzle • Switch / PC', rating: '4,7' },
    { id: '6', title: 'Neva', badge: 'ESCOLHA INDIE', platform: 'Aventura • Multi', rating: '4,6' },
  ];

  const renderGameGrid = (games) => (
    <View style={styles.gridContainer}>
      {games.map((game) => (
        <TouchableOpacity key={game.id} style={styles.gameCard} activeOpacity={0.8}>
          <View style={styles.gameImagePlaceholder}>
            <Text style={{ fontSize: 24 }}>🎮</Text>
          </View>
          <Text style={styles.badgeText}>{game.badge}</Text>
          <Text style={styles.gameCardTitle} numberOfLines={1}>{game.title}</Text>
          <Text style={styles.gameCardSubtitle} numberOfLines={1}>{game.platform}</Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.starIcon}>★</Text>
            <Text style={styles.ratingScore}>{game.rating}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0c0e12" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        <View style={styles.header}>
          <Text style={styles.headerSubtitle}>DESCOBRIR</Text>
          <Text style={styles.headerTitle}>Catálogo</Text>
        </View>

        <View style={styles.searchBarContainer}>
          <Text style={{ color: '#9ca3af', fontSize: 16 }}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar jogo, estúdio ou gênero..."
            placeholderTextColor="#6b7280"
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
          {categories.map((cat) => (
            <TouchableOpacity key={cat} style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]} onPress={() => setSelectedCategory(cat)}>
              <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
          {filters.map((filter) => (
            <TouchableOpacity key={filter} style={styles.filterChip}>
              <Text style={styles.filterText}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Links Removidos nas Seções */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Mais avaliados da semana</Text>
        </View>
        {renderGameGrid(topRated)}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Lançamentos</Text>
        </View>
        {renderGameGrid(newReleases)}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Indies aclamados</Text>
        </View>
        {renderGameGrid(indieHits)}

      </ScrollView>
    </SafeAreaView>
  );
}