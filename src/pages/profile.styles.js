import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0e12',
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatarImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#a3e635',
    backgroundColor: '#273238',
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelBadge: {
    position: 'absolute',
    bottom: -6,
    alignSelf: 'center',
    backgroundColor: '#a3e635',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  levelText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#0c0e12',
  },
  profileInfo: {
    flex: 1,
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  userTag: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
  },
  bio: {
    fontSize: 12,
    color: '#d1d5db',
    lineHeight: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#161920',
    borderRadius: 16,
    padding: 16,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: '#252932',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 10,
    color: '#9ca3af',
    marginTop: 2,
    textTransform: 'uppercase',
  },
  statBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#252932',
  },
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#161920',
  },
  tabButtonActive: {
    backgroundColor: '#a3e635',
  },
  tabText: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#0c0e12',
    fontWeight: 'bold',
  },
  reviewCard: {
    backgroundColor: '#161920',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#252932',
  },
  reviewCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  reviewGameTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  statusBadge: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#a3e635',
    textTransform: 'uppercase',
  },
  reviewSnippet: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 8,
  },
  starsRow: {
    flexDirection: 'row',
  },
  starIcon: {
    color: '#a3e635',
    fontSize: 16,
    marginRight: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 12,
    marginBottom: 12,
  },
  wishlistScroll: {
    marginBottom: 20,
  },
  wishlistCard: {
    width: 100,
    marginRight: 12,
  },
  wishlistImage: {
    width: 100,
    height: 120,
    backgroundColor: '#161920',
    borderRadius: 12,
    marginBottom: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#252932',
  },
  wishlistTitle: {
    fontSize: 12,
    color: '#ffffff',
    fontWeight: '600',
    textAlign: 'center',
  },
});