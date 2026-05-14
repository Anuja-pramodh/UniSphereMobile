import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { homeStyles } from './HomeStyle';
import Header from '../../components/Header/Header';
import Navbar from '../../components/Navbar/Navbar';
import { styles } from '../StudentPortal/StudentPortalStyle';

// 1. HomeScreen එකට 'navigation' prop එක ලබා දීම
const HomeScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const currentDate = new Date();

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // 2. target එක ලෙස App.js එකේ ඇති Screen Name එකම ලබා දිය යුතුයි
  const features = [
    { 
      id: 1, 
      title: 'Check-in & Rewards', 
      target: 'Rewards', 
      description: 'Scan in, track visits, and earn rewards.', 
      image: require('../../../assets/images/Menu/checkin.png') 
    },
    { 
      id: 2, 
      title: 'Campus Clubs Connector', 
      target: 'Clubs', 
      description: 'Discover clubs and connect.', 
      image: require('../../../assets/images/Menu/clubs.png') 
    },
    { 
      id: 3, 
      title: 'Transit & Navigation', 
      target: 'Transit', 
      description: 'Live routes and campus maps.', 
      image: require('../../../assets/images/Menu/transit.png') 
    },
    { 
      id: 4, 
      title: 'Facility & Event Updates', 
      target: 'Event', 
      description: 'Latest schedules and events.', 
      image: require('../../../assets/images/Menu/facility.png') 
    },
  ];

  return (
    <View style={homeStyles.container}>
      <Image source={require('../../../assets/images/background.png')} style={homeStyles.bgImage} />
      
      <Header/>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ 
          paddingBottom: 100 + insets.bottom,
          flexGrow: 1 
        }}
      >
        <View style={homeStyles.welcomeSection}>
          <Text style={homeStyles.welcomeText}>Welcome back, Anuja! 👋</Text>
          <View style={homeStyles.clockContainer}>
            <Text style={homeStyles.dateText}>{formatDate(currentDate)}</Text>
          </View>
        </View>

        <View style={homeStyles.academicCard}>
          <Text style={homeStyles.academicTitle}>Academic Hub</Text>
          <Text style={homeStyles.academicDesc}>
            Access your grades, enrollment status, and official documents.
          </Text>
          {/* ✅ Student Portal එකට යන Button එක */}
          <TouchableOpacity 
            style={homeStyles.portalButton} 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('StudentPortal')}
          >
            <Text style={homeStyles.portalButtonText}>Go to Student Portal</Text>
          </TouchableOpacity>
        </View>

        <View style={homeStyles.featureList}>
          {features.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={homeStyles.featureCard}
              activeOpacity={0.8}
              // ✅ කාඩ් එක ක්ලික් කළ විට පේජ් එක මාරු කිරීම
              onPress={() => navigation.navigate(item.target)}
            >
              <Image source={item.image} style={homeStyles.featureImage} />
              <View style={homeStyles.featureText}>
                <Text style={homeStyles.featureTitle}>{item.title}</Text>
                <Text style={homeStyles.featureDesc}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Navbar එකට active tab එක ලෙස Home ලබා දීම */}
      <Navbar activeTab="Home" navigation={navigation} />
    </View>
  );
};

export default HomeScreen;