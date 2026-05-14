import { StyleSheet, Dimensions, Platform, StatusBar } from 'react-native';

const { width } = Dimensions.get('window');

export const taskStyles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f7f9fb' 
  },
  
  // --- Scroll & Layout ---
  scrollContent: { 
    paddingHorizontal: 20, 
    // Header එකට ඉඩ තබා ScrollView එක පටන් ගැනීමට
    paddingTop: 110, 
    paddingBottom: 100 
  },

  // --- Hero Banner Section ---
  heroCard: { 
    height: 200, 
    borderRadius: 24, 
    overflow: 'hidden', 
    marginTop: 10,
    backgroundColor: '#00193c',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  heroImg: { 
    ...StyleSheet.absoluteFillObject,
    opacity: 0.7 
  },
  heroOverlay: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(0, 25, 60, 0.4)', 
    padding: 20, 
    justifyContent: 'flex-end' 
  },
  badge: { 
    backgroundColor: '#83c1fe', 
    alignSelf: 'flex-start', 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 6,
    marginBottom: 8
  },
  badgeText: { 
    fontSize: 10, 
    fontWeight: '900', 
    color: '#001d34',
    letterSpacing: 1
  },
  heroTitle: { 
    color: '#ffffff', 
    fontSize: 24, 
    fontWeight: '800', 
    lineHeight: 28 
  },
  heroSub: { 
    color: 'rgba(255,255,255,0.8)', 
    fontSize: 13, 
    marginTop: 4,
    lineHeight: 18
  },

  // --- Stats Overview (Asymmetric) ---
  statsContainer: { 
    flexDirection: 'row', 
    gap: 12, 
    marginTop: 20 
  },
  mainStatBox: { 
    flex: 1.8, 
    backgroundColor: '#ffffff', 
    padding: 20, 
    borderRadius: 24, 
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  rankBox: { 
    flex: 1, 
    backgroundColor: '#00193c', 
    padding: 15, 
    borderRadius: 24, 
    alignItems: 'center',
    justifyContent: 'center'
  },
  statLabel: { 
    color: '#43474f', 
    fontSize: 12, 
    fontWeight: '700',
    textTransform: 'uppercase'
  },
  pointsRow: { 
    flexDirection: 'row', 
    alignItems: 'baseline', 
    marginTop: 5, 
    gap: 4 
  },
  pointsValue: { 
    fontSize: 32, 
    fontWeight: '800', 
    color: '#00193c' 
  },
  pointsUnit: { 
    fontSize: 10, 
    fontWeight: '700', 
    color: '#7796d1' 
  },
  rankTitle: { 
    color: '#ffffff', 
    fontWeight: '700', 
    fontSize: 12,
    marginTop: 6
  },
  progressBar: { 
    width: '100%', 
    height: 4, 
    backgroundColor: 'rgba(255,255,255,0.2)', 
    borderRadius: 2, 
    marginTop: 10 
  },
  progressFill: { 
    height: '100%', 
    backgroundColor: '#83c1fe', 
    borderRadius: 2 
  },

  // --- Section Header ---
  sectionHeader: { 
    marginTop: 30, 
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end'
  },
  sectionTitle: { 
    fontSize: 22, 
    fontWeight: '800', 
    color: '#00193c' 
  },
  sectionSub: { 
    color: '#43474f', 
    fontSize: 13,
    marginTop: 2
  },

  // --- Task Card Styling ---
  taskGrid: { 
    gap: 15 
  },
  card: { 
    backgroundColor: '#ffffff', 
    padding: 20, 
    borderRadius: 24, 
    elevation: 3, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 10,
    borderWidth: 1,
    borderColor: '#eceef0'
  },
  cardTop: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  iconCircle: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: '#d7e2ff', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  cardPoints: { 
    fontSize: 18, 
    fontWeight: '800', 
    color: '#14629a' 
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    marginTop: 15, 
    color: '#191c1e' 
  },
  cardDesc: { 
    fontSize: 13, 
    color: '#43474f', 
    marginTop: 4, 
    lineHeight: 18 
  },
  cardFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 20 
  },
  statusBadge: { 
    backgroundColor: '#f2f4f6', 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 8 
  },
  statusText: { 
    fontSize: 10, 
    fontWeight: '800', 
    color: '#43474f',
    letterSpacing: 0.5
  },
  cardBtn: { 
    backgroundColor: '#00193c', 
    paddingHorizontal: 18, 
    paddingVertical: 8, 
    borderRadius: 12 
  },
  btnText: { 
    color: '#ffffff', 
    fontWeight: '700', 
    fontSize: 12 
  },
  completedCard: {
    opacity: 0.6,
    backgroundColor: '#f8f9fa'
  }
});