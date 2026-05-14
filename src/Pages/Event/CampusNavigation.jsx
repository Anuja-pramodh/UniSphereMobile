import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, FlatList,
  SafeAreaView, StyleSheet, Dimensions,
  Platform, StatusBar, Animated
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const navigationData = [
  {
    id: '1',
    name: 'Library',
    icon: 'bank',
    color: '#185FA5',
    bg: '#E6F1FB',
    sub: 'Main academic building',
    video: require('../../../assets/Map/library.mp4'),
  },
  {
    id: '2',
    name: 'Main Cafeteria',
    icon: 'silverware-fork-knife',
    color: '#854F0B',
    bg: '#FAEEDA',
    sub: 'Dining hall',
    video: require('../../../assets/Map/main cafe.mp4'),
  },
  {
    id: '3',
    name: 'Open Cafeteria',
    icon: 'table-furniture',
    color: '#3B6D11',
    bg: '#EAF3DE',
    sub: 'Outdoor seating area',
    video: require('../../../assets/Map/open cafe.mp4'),
  },
   {
    id: '4',
    name: 'Auditorium',
    icon: 'seat',
    color: '#A32D2D',
    bg: '#FCEBEB',
    sub: 'Auditorium',
    video: require('../../../assets/Map/main building.mp4'),
  },
  {
    id: '5',
    name: 'Gym & Swimming Pool',
    icon: 'swim',
    color: '#A32D2D',
    bg: '#FCEBEB',
    sub: 'Sports complex',
    video: require('../../../assets/Map/gym.mp4'),
  },
  {
    id: '6',
    name: 'Zineth Building',
    icon: 'office-building',
    color: '#534AB7',
    bg: '#EEEDFE',
    sub: 'Administrative center',
    video: require('../../../assets/Map/Zineth building gfloor.mp4'),
  },
  {
    id: '7',
    name: 'Aircraft in Campus',
    icon: 'airplane',
    color: '#0F6E56',
    bg: '#E1F5EE',
    sub: 'Aviation exhibit',
    video: require('../../../assets/Map/aircraft.mp4'),
  },
];

const CampusNavigation = ({ navigation }) => {
  const [activeItem, setActiveItem]   = useState(navigationData[0]);
  const [isPlaying, setIsPlaying]     = useState(true);
  const [isSwitching, setIsSwitching] = useState(false);

  const videoRef  = useRef(null);
  const fadeAnim  = useRef(new Animated.Value(1)).current;
  const labelAnim = useRef(new Animated.Value(1)).current;

  const switchVideo = async (item) => {
    if (isSwitching || activeItem?.id === item.id) return;
    setIsSwitching(true);

    // Pause old video
    await videoRef.current?.pauseAsync().catch(() => {});

    // Fade out video + label
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 0, duration: 220, useNativeDriver: true }),
      Animated.timing(labelAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      // Swap source
      setActiveItem(item);
      setIsPlaying(true);

      // Small delay for new source to mount, then fade in
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(fadeAnim,  { toValue: 1, duration: 280, useNativeDriver: true }),
          Animated.timing(labelAnim, { toValue: 1, duration: 220, useNativeDriver: true }),
        ]).start(() => setIsSwitching(false));
      }, 80);
    });
  };

  const handleSelect = async (item) => {
    if (activeItem?.id === item.id) {
      // Toggle play / pause on same item
      if (isPlaying) {
        await videoRef.current?.pauseAsync().catch(() => {});
        setIsPlaying(false);
      } else {
        await videoRef.current?.playAsync().catch(() => {});
        setIsPlaying(true);
      }
    } else {
      await switchVideo(item);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      {/* ── Header ── */}
      <View style={styles.header}>
        {navigation && (
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color="#0D2B55" />
          </TouchableOpacity>
        )}
        <View>
          <Text style={styles.headerTitle}>Campus Navigation</Text>
          <Text style={styles.headerSub}>Tap a location to watch the tour</Text>
        </View>
      </View>

      {/* ── Video Box ── */}
      <View style={styles.videoBox}>

        {/* Fading video layer */}
        <Animated.View style={[StyleSheet.absoluteFill, { opacity: fadeAnim }]}>
          <Video
            ref={videoRef}
            source={activeItem.video}
            style={styles.video}
            resizeMode={ResizeMode.COVER}
            useNativeControls
            shouldPlay={true}
            isLooping={true}
            onPlaybackStatusUpdate={(status) => {
              if (status.isLoaded) setIsPlaying(status.isPlaying);
            }}
          />
        </Animated.View>

        {/* Location label overlay */}
        <Animated.View style={[styles.videoLabel, { opacity: labelAnim }]}>
          <View style={[styles.labelDot, { backgroundColor: activeItem.color }]} />
          <Text style={styles.labelText}>{activeItem.name}</Text>
        </Animated.View>

      </View>

      {/* ── Location List ── */}
      <FlatList
        data={navigationData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isActive = activeItem?.id === item.id;
          return (
            <TouchableOpacity
              style={[styles.navItem, isActive && styles.navItemActive]}
              onPress={() => handleSelect(item)}
              activeOpacity={0.75}
            >
              <View style={[styles.navIconBox, { backgroundColor: isActive ? item.color : item.bg }]}>
                <MaterialCommunityIcons
                  name={item.icon}
                  size={22}
                  color={isActive ? '#FFF' : item.color}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.navName, isActive && { color: item.color }]}>{item.name}</Text>
                <Text style={styles.navSub}>{item.sub}</Text>
              </View>
              <View style={[styles.playBadge, { backgroundColor: isActive ? item.color : item.bg }]}>
                <Ionicons
                  name={isActive && isPlaying ? 'pause' : 'play'}
                  size={14}
                  color={isActive ? '#FFF' : item.color}
                />
              </View>
            </TouchableOpacity>
          );
        }}
      />

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5EA',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0D2B55',
  },
  headerSub: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },

  // Video Box
  videoBox: {
    width: width - 32,
    height: width - 32,
    margin: 16,
    borderRadius: 18,
    backgroundColor: '#111',
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  videoLabel: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  labelDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  labelText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },

  // List
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 13,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#EBEBF0',
    marginBottom: 10,
    elevation: 1,
  },
  navItemActive: {
    borderColor: '#1A46BE',
    backgroundColor: '#F5F8FF',
  },
  navIconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 3,
  },
  navSub: {
    fontSize: 11,
    color: '#8E8E93',
  },
  playBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CampusNavigation;