import React, { useEffect, useRef } from 'react';
import { View, Text, Image, ImageBackground, Animated } from 'react-native';
import { styles } from './StudentPortalStyle'; 

const StudentPortal = () => {
  const loadingAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    
    Animated.loop(
      Animated.timing(loadingAnim, {
        toValue: 1,
        duration: 2000, 
        useNativeDriver: false,
      })
    ).start();
  }, [loadingAnim]);

  const barWidth = loadingAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <ImageBackground 
      source={require('../../../assets/images/background.png')} 
      style={styles.wrapper}
    >
      <View style={styles.overlay}>
    
        <View style={styles.centerContent}>
          
          <View style={styles.brandSection}>
            <Image 
              source={require('../../../assets/images/unisphere-logo2.png')} 
              style={styles.logo} 
            />
          </View>

          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>LOADING...</Text>
            <View style={styles.loadingTrack}>
              <Animated.View style={[styles.loadingFill, { width: barWidth }]} />
            </View>
            <Text style={styles.statusMsg}>Initializing secure environment</Text>
          </View>

        </View>
      </View>
    </ImageBackground>
  );
};

export default StudentPortal;