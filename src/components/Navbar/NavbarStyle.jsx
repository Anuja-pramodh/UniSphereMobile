import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

export const navStyles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.08)',
    paddingVertical: 17,
    position: 'absolute',
    bottom: 0,
    width: width,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLabel: {
    fontSize: 10,
    color: '#AAAAAA',
    marginTop: 2,
  },
  navLabelActive: {
    color: '#0D2B55',
    fontWeight: '700',
  },
});