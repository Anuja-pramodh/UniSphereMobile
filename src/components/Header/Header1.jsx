import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';

const Header = ({ name = "Anuja Pramodh", profileImage }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        {/* Logo Section */}
        <View style={styles.logoWrapper}>
          <Image 
            source={require('../../../assets/images/unisphere-logo3.png')} 
            style={styles.logoIcon}
            resizeMode="contain"
          />
          <Text style={styles.logoText}>UniSphere</Text>
        </View>

        {/* Profile Section */}
        <TouchableOpacity activeOpacity={0.7} style={styles.profileWrapper}>
          <Image 
            source={profileImage || require('../../../assets/images/Menu/avatar.png')} 
            style={styles.avatar}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    // Ensures the header doesn't overlap the status bar on Android
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerContainer: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9', // Subtle divider line
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 35,
    height: 35,
    marginRight: 10,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172ab7', // Deep navy/dark blue from your logo
    letterSpacing: -0.5,
  },
  profileWrapper: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
});

export default Header;