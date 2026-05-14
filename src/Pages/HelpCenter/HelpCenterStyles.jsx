import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  /* ── Screen & Background ── */
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  bgImage: {
    position: 'absolute',
    width: width,
    height: height,
    top: 0,
    left: 0,
    resizeMode: 'cover',
    zIndex: 0, // අන්තර්ගතයට පිටුපසින් තැබීමට
  },

  /* ── Header ── */
  helpHeader: {
    backgroundColor: '#002855',
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 35,
    paddingHorizontal: 28,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  headerSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    lineHeight: 18,
    maxWidth: 300,
    alignSelf: 'center',
  },

  /* ── Body (Fit to one page) ── */
  helpBody: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 200,
    alignItems: 'center',
    justifyContent: 'center', // අන්තර්ගතය මැදට ගෙන ඒමට
  },

  /* ── Intro ── */
  intro: {
    alignItems: 'center',
    marginTop:10,
  },
  introTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 6,
  },
  introSubtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 19,
    maxWidth: 280,
  },

  /* ── Support Cards ── */
  supportCard: {
    marginTop:15,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  supportCardAlt: {
    backgroundColor: '#f8fafc',
  },

  /* ── Icon ── */
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ffffff00',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  iconImg: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },

  /* ── Card Text ── */
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  cardDesc: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginVertical: 6,
  },
  contactLink: {
    fontSize: 16,
    fontWeight: '700',
    color: '#002855',
  },

  /* ── Return Button ── */
  returnBtn: {
    marginTop: 10,
    padding: 10,
  },
  returnBtnText: {
    fontSize: 13,
    color: '#94a3b8',
    textDecorationLine: 'underline',
  },
});