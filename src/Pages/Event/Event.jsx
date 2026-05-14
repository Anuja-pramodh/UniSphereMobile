import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity,
  SafeAreaView, FlatList, Modal, Pressable,
  Platform, StatusBar as RNStatusBar
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  Ionicons, MaterialCommunityIcons,
  FontAwesome5, SimpleLineIcons, Feather
} from '@expo/vector-icons';
import styles from './EventStyle';

import Header from "../../components/Header/Header";
import Navbar from "../../components/Navbar/Navbar";

// ─── Facilities Data ───────────────────────────────────────────────────────────
const facilitiesData = [
  {
    id: '1', name: 'Cafeteria', fullName: 'Campus Cafeteria', icon: 'silverware-fork-knife',
    desc: 'Our main dining hall offering a wide variety of fresh, healthy meals, including vegetarian and vegan options.',
    contact: '(555) 123-4567', tags: ['Free Wi-Fi', 'Vegan Options', 'Charging Ports'],
    image: require('../../../assets/images/Event/main.png')
  },
  {
    id: '2', name: 'GYM', fullName: 'Student Fitness Center', icon: 'dumbbell',
    desc: 'A state-of-the-art facility featuring cardio machines, free weights, and dedicated studios.',
    contact: '(555) 987-6543', tags: ['Showers Available', 'Locker Rooms'],
    image: require('../../../assets/images/Event/fitness.png')
  },
  {
    id: '3', name: 'Health Clinic', fullName: 'Campus Health Clinic', icon: 'pill',
    desc: 'Providing comprehensive medical services to students and staff, including primary care and wellness.',
    contact: '(555) 765-4321', tags: ['Primary Care', 'Lab Services'],
    image: require('../../../assets/images/Event/lounge.png')
  },
  {
    id: '4', name: 'Main Library', fullName: 'Main Library', icon: 'book-open-variant',
    desc: 'A quiet place for research and study with access to digital resources and private rooms.',
    contact: '(555) 321-7890', tags: ['Printing', 'Private Rooms'],
    image: require('../../../assets/images/Event/labs.png')
  },
  {
    id: '5', name: 'The Stadium', fullName: 'University Stadium', icon: 'stadium-variant',
    desc: 'Home to our track and field events and football matches. Features high-capacity seating.',
    contact: '(555) 987-0001', tags: ['Accessible', 'Concessions'],
    image: require('../../../assets/images/Event/fitness.png')
  },
];

// ─── Events Data ───────────────────────────────────────────────────────────────
const eventsData = [
  { id: '1', date: '24', month: 'OCT', title: 'Distinguished Guest Speaker Series', location: 'Great Auditorium' },
  { id: '2', date: '02', month: 'NOV', title: 'Fall Semester Career Fair', location: 'Student Union Ballroom' },
];

// ─── Campus Spaces Data ───────────────────────────────────────────────────────
const spacesData = [
  { id: '1', title: 'MAIN CAMPUS',     desc: 'Central historic grounds and administrative hubs.',  image: require('../../../assets/images/Event/main.png') },
  { id: '2', title: 'STUDY ZONES',     desc: 'High-focus areas with premium quiet amenities.',      image: require('../../../assets/images/Event/study.png') },
  { id: '3', title: 'INNOVATION LABS', desc: 'Advanced creative and technical resources.',          image: require('../../../assets/images/Event/labs.png') },
  { id: '4', title: 'FITNESS CENTERS', desc: 'Full-scale health and wellness facilities.',          image: require('../../../assets/images/Event/fitness.png') },
  { id: '5', title: 'STUDENT LOUNGES', desc: 'Relaxed spaces for socialization and group work.',   image: require('../../../assets/images/Event/lounge.png') },
  { id: '6', title: 'EVENT HALL',      desc: 'Formal venues for conferences and social galas.',    image: require('../../../assets/images/Event/event_hall.png') },
];

// ─── Space Card ───────────────────────────────────────────────────────────────
const SpaceCard = ({ item }) => (
  <View style={styles.gridCard}>
    <Image source={item.image} style={styles.gridImage} />
    <View style={styles.gridInfo}>
      <Text style={styles.gridTitle}>{item.title}</Text>
      <Text style={styles.gridDesc}>{item.desc}</Text>
    </View>
  </View>
);

// ─── Main Event Screen ────────────────────────────────────────────────────────
const Event = ({ navigation }) => {
  const [modalVisible, setModalVisible]         = useState(false);
  const [selectedFacility, setSelectedFacility] = useState(null);

  const openPopup = (item) => {
    setSelectedFacility(item);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Image source={require('../../../assets/images/background.png')} style={styles.bgImage} />
      
      <Header/>

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

          {/* ── Banner ── */}
          <View style={styles.banner}>
            <Image source={require('../../../assets/images/Event/Header.png')} style={styles.bannerImage} />
            <View style={styles.bannerOverlay}>
              <View style={styles.annTag}><Text style={styles.annText}>ANNOUNCEMENT</Text></View>
              <Text style={styles.bannerTitle}>Facility & Event Updates</Text>
              <Text style={styles.bannerSub}>Stay updated with the latest campus changes.</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.mapNavBtn}
            onPress={() => navigation.navigate('CampusNavigation')}
            activeOpacity={0.8}
          >
            <Ionicons name="navigate-circle-outline" size={22} color="#000000" />
            <Text style={styles.mapNavBtnText}>Campus Navigation</Text>
          </TouchableOpacity>


          {/* ── Facilities ── */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Facilities</Text>
            {/* View Map → navigates to CampusNavigation screen */}
          </View>
          
          <FlatList
            horizontal
            data={facilitiesData}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 16 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.facilityItem} onPress={() => openPopup(item)}>
                <View style={styles.facilityIcon}>
                  {item.icon === 'dumbbell'
                    ? <FontAwesome5 name="dumbbell" size={20} color="#1A1A1A" />
                    : <MaterialCommunityIcons name={item.icon} size={26} color="#1A1A1A" />
                  }
                </View>
                <Text style={styles.facilityName}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />

          {/* ── Upcoming Events ── */}
          <Text style={[styles.sectionTitle, { marginLeft: 16, marginTop: 24, marginBottom: 12 }]}>
            Upcoming Events
          </Text>
          {eventsData.map(event => (
            <TouchableOpacity key={event.id} style={styles.eventCard}>
              <View style={styles.dateBox}>
                <Text style={styles.day}>{event.date}</Text>
                <Text style={styles.month}>{event.month}</Text>
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <View style={styles.locRow}>
                  <SimpleLineIcons name="location-pin" size={12} color="#8E8E93" />
                  <Text style={styles.eventLoc}> {event.location}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#D1D1D6" style={{ alignSelf: 'center' }} />
            </TouchableOpacity>
          ))}

          {/* ── Campus Spaces ── */}
          <Text style={[styles.sectionTitle, { marginLeft: 16, marginTop: 24, marginBottom: 12 }]}>
            Campus Spaces
          </Text>
          <View style={styles.gridContainer}>
            {spacesData.map(space => (
              <SpaceCard key={space.id} item={space} />
            ))}
          </View>

          <View style={{ height: 110 }} />
        </ScrollView>
      </SafeAreaView>

      {/* ── Facility Detail Modal ── */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            {selectedFacility && (
              <>
                <Image source={selectedFacility.image} style={styles.modalImage} />
                <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
                  <Ionicons name="close" size={24} color="white" />
                </TouchableOpacity>
                <View style={styles.modalBody}>
                  <Text style={styles.modalTitle}>{selectedFacility.fullName}</Text>
                  <Text style={styles.modalDesc}>{selectedFacility.desc}</Text>
                  <View style={styles.contactBox}>
                    <Feather name="phone" size={18} color="#1A46BE" />
                    <View style={{ marginLeft: 12 }}>
                      <Text style={styles.contactLabel}>CONTACT</Text>
                      <Text style={styles.contactValue}>{selectedFacility.contact}</Text>
                    </View>
                  </View>
                  <View style={styles.tagContainer}>
                    {selectedFacility.tags.map((tag, idx) => (
                      <View key={idx} style={styles.modalTag}>
                        <Text style={styles.modalTagText}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </>
            )}
          </View>
        </Pressable>
      </Modal>

      <View style={styles.navWrapper}>
        <Navbar activeTab="Event" navigation={navigation} />
      </View>
    </View>
  );
};

export default Event;