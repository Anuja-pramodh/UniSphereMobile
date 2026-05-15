import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0)', 
    justifyContent: 'center', 
    alignItems: 'center', 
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
    width: width * 0.6, 
    backgroundColor: 'rgba(0, 0, 0, 0.21)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  loadingFill: {
    height: '100%',
    backgroundColor: '#000000', 
  },
  statusMsg: {
    color: '#000000',
    marginTop: 15,
    fontSize: 12,
    fontStyle: 'italic',
  },
});