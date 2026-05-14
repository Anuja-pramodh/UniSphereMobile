import { StyleSheet, Dimensions, Platform, StatusBar } from 'react-native';

const { width, height } = Dimensions.get('window');

export const rewardStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent", // සුදු පටිය අයින් කිරීමට
  },
  bgImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width,
    height: height,
    resizeMode: "cover",
  },
  headerFixed: {
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    zIndex: 100,
  },
  mainWrapper: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollPadding: {
    paddingTop: 10, // Header එකට යටින් content පටන් ගැනීමට
    paddingBottom: 120,
  },

  // --- Hero Section (Blue Card) ---
  heroSection: {
    paddingHorizontal: 16,
    marginTop: 10,
  },
  mainCard: {
    borderRadius: 28,
    padding: 24,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#1A46BE',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 6,
    lineHeight: 18,
  },
  balanceBox: {
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 4,
  },
  balanceValue: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFF',
  },
  balanceUnit: {
    fontSize: 18,
    color: '#FFF',
    marginLeft: 6,
    fontWeight: '600',
  },

  actionRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },
  primaryAction: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  primaryActionText: {
    color: '#1A46BE',
    fontWeight: '800',
    fontSize: 14,
  },
  secondaryAction: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  secondaryActionText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  accentCircle: {
    position: 'absolute',
    bottom: -40,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    marginTop: 28,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
  },
  sectionSub: {
    fontSize: 13,
    color: '#64748B',
  },
  seeAll: {
    color: '#1A46BE',
    fontWeight: '700',
    fontSize: 14,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(241, 245, 249, 0.5)',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  rewardImg: {
    width: 75,
    height: 75,
    borderRadius: 18,
    backgroundColor: '#F8FAFC',
  },
  cardContent: {
    flex: 1,
    marginLeft: 15,
  },
  tag: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 5,
  },
  tagText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#1A46BE',
  },
  cardName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
  },
  cardCost: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A46BE',
    marginTop: 2,
  },
  actionIconBox: {
    width: 36,
    height: 36,
    backgroundColor: '#F1F5F9',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activityHeader: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
    marginLeft: 20,
    marginTop: 25,
    marginBottom: 15,
  },
  activityContainer: {
    backgroundColor: 'rgba(241, 245, 249, 0.5)',
    marginHorizontal: 16,
    borderRadius: 28,
    padding: 6,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 22,
    marginBottom: 4,
  },
  activityIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  activityDate: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  activityPoints: {
    fontSize: 14,
    fontWeight: '800',
  },
});