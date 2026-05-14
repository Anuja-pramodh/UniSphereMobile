import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0)', // පසුබිම පැහැදිලිව පෙනීමට
    justifyContent: 'center', // සිරස් අතට මැදට
    alignItems: 'center', // තිරස් අතට මැදට
  },
  centerContent: {
    alignItems: 'center',
    width: '100%',
  },

  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  loadingContainer: {
    alignItems: 'center',
    width: '100%',
  },
  loadingText: {
    color: '#000000',
    letterSpacing: 2,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  loadingTrack: {
    height: 4,
    width: width * 0.6, // ✅ බාර් එකේ දිග මෙතැනින් අඩු කළ හැක (තිරයෙන් 60%)
    backgroundColor: 'rgba(0, 0, 0, 0.21)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingFill: {
    height: '100%',
    backgroundColor: '#000000', // ඔබේ තේමාවට අනුව පාට වෙනස් කරන්න
  },
  statusMsg: {
    color: '#000000',
    marginTop: 15,
    fontSize: 12,
    fontStyle: 'italic',
  },
});