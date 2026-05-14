import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const Intro = ({ navigation }) => {
  // Animation සඳහා අගයන් දෙකක් (Opacity සහ Scale)
  const fadeAnim = useRef(new Animated.Value(0)).current; 
  const scaleAnim = useRef(new Animated.Value(0.3)).current; 

  useEffect(() => {
    // Animations දෙකම එකවර ආරම්භ කිරීම
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500, // තත්පර 1.5ක් ඇතුළත පෙනී යයි
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4, // Bounce ගතිය පාලනය කිරීමට
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Animation එක ඉවර වී තත්පර 1කට පසු Login එකට යන්න
      setTimeout(() => {
        navigation.replace('Login');
      }, 1000);
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../../assets/images/unisphere-logo2.png')} // ඔයාගේ Logo එකේ path එක
        style={[
          styles.logo,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // සම්පූර්ණ සුදු පසුබිම
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.8, // Screen එකෙන් 60% ක ප්‍රමාණයක්
    height: width * 0.8,
  },
});

export default Intro;