import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0e12',
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  header: {
    marginBottom: 16,
  },
  headerSubtitle: {
    fontSize: 11,
    color: '#a3e635',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161920',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#252932',
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 14,
    marginLeft: 8,
  },
  categoriesScroll: {
    marginBottom: 12,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#161920',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#252932',
  },
  categoryChipActive: {
    backgroundColor: '#a3e635',
    borderColor: '#a3e635',
  },
  categoryText: {
    color: '#9ca3af',
    fontSize: 13,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#0c0e12',
    fontWeight: 'bold',
  },
  filtersScroll: {
    marginBottom: 20,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#161920',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#252932',
  },
  filterText: {
    color: '#d1d5db',
    fontSize: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  sectionLink: {
    fontSize: 12,
    color: '#a3e635',
    fontWeight: '600',
  },
  gridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  gameCard: {
    width: '48%',
    backgroundColor: '#161920',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#252932',
  },
  gameImagePlaceholder: {
    height: 100,
    backgroundColor: '#273238',
    borderRadius: 12,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 10,
    color: '#a3e635',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  gameCardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  gameCardSubtitle: {
    fontSize: 11,
    color: '#9ca3af',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    color: '#a3e635',
    fontSize: 14,
    marginRight: 4,
  },
  ratingScore: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});