import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 25,
  },
  welcomeText: {
    color: '#A0C4FF',
    fontSize: 20,
    fontWeight: '400',
    letterSpacing: 1,
  },
  userNameText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 183, 255, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  card: {
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
    marginBottom: 25,
  },
  cardBadge: {
    color: '#38BDF8',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardDescription: {
    color: '#CBD5E1',
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  cardGame: {
    backgroundColor: 'rgba(10, 18, 32, 0.65)',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 15,
  },
  gameHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  gameTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  rating: {
    color: '#FACC15',
    fontWeight: 'bold',
    fontSize: 14,
  },
  author: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 8,
  },
  reviewText: {
    color: '#E2E8F0',
    fontSize: 14,
    fontStyle: 'italic',
  },
  actionButton: {
    backgroundColor: '#0284C7',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButton: {
    alignItems: 'center',
    padding: 10,
  },
  logoutText: {
    color: '#94A3B8',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});