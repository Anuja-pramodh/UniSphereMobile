import { StyleSheet } from 'react-native';

export const headerStyles = StyleSheet.create({
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 0,
    flexDirection: 'row',
    justifyContent: 'flex-end', 
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.08)',
    height: 100, 
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1, 
    justifyContent: 'flex-end',
  },
  headerTextGroup: {
    marginTop:40,
    flex: 1, 
    alignItems: 'flex-end',
  },
  headerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000000',
  },
  headerRole: {
    fontSize: 12,
    color: 'rgba(0,0,0,0.5)',
  },
  avatar: {
    marginTop:40,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
});