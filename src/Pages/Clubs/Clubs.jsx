import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, FlatList, Image, 
  Alert, ScrollView, Modal, Pressable,StyleSheet
} from "react-native";
import { Ionicons, Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

import Header from '../../components/Header/Header';
import Navbar from '../../components/Navbar/Navbar';
import { styles } from "./ClubsStyle";

const localClubs = [
  // --- ARTS ---
  {
    id: "1",
    name: "Music Society",
    category: "Arts",
    members: "60 Members",
    desc: "For students passionate about singing and instruments.",
    email: "music@campus.lk",
    image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },
  {
    id: "2",
    name: "Photography Club",
    category: "Arts",
    members: "90 Members",
    desc: "Capture moments and improve photography skills.",
    email: "photo@campus.lk",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },
  {
    id: "3",
    name: "Drama Club",
    category: "Arts",
    members: "50 Members",
    desc: "Acting, stage drama and performances.",
    email: "drama@campus.lk",
    image: "https://images.unsplash.com/photo-1533106958148-daaeab8b83fe?q=80&w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },
  {
    id: "4",
    name: "Art Club",
    category: "Arts",
    members: "40 Members",
    desc: "Drawing, painting and creative art.",
    email: "art@campus.lk",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },

  // --- SPORTS ---
  {
    id: "5",
    name: "Football Team",
    category: "Sports",
    members: "35 Members",
    desc: "Training and matches for football players.",
    email: "football@campus.lk",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  },
  {
    id: "6",
    name: "Cricket Club",
    category: "Sports",
    members: "70 Members",
    desc: "Practice sessions and tournaments.",
    email: "cricket@campus.lk",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  },
  {
    id: "7",
    name: "Basketball Club",
    category: "Sports",
    members: "30 Members",
    desc: "Campus basketball team and training.",
    email: "basket@campus.lk",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  },
  {
    id: "8",
    name: "Swimming Club",
    category: "Sports",
    members: "45 Members",
    desc: "Swimming practice and competitions.",
    email: "swim@campus.lk",
    image: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=600",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  },

  // --- TECH ---
  {
    id: "9",
    name: "IT Society",
    category: "Tech",
    members: "120 Members",
    desc: "Workshops and tech events.",
    email: "it@campus.lk",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },
  {
    id: "10",
    name: "Coding Club",
    category: "Tech",
    members: "150 Members",
    desc: "Programming and hackathons.",
    email: "coding@campus.lk",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },
  {
    id: "11",
    name: "Robotics Club",
    category: "Tech",
    members: "60 Members",
    desc: "Build robots and learn automation.",
    email: "robot@campus.lk",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },
  {
    id: "12",
    name: "Cyber Security Club",
    category: "Tech",
    members: "40 Members",
    desc: "Learn ethical hacking basics.",
    email: "cyber@campus.lk",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },

  // --- SOCIAL ---
  {
    id: "13",
    name: "Leo Club",
    category: "Social",
    members: "100 Members",
    desc: "Community service and leadership.",
    email: "leo@campus.lk",
    image: "https://images.unsplash.com/vector-1742644029117-169c0c1246eb?q=80&w=512&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  },
  {
    id: "14",
    name: "Rotaract Club",
    category: "Social",
    members: "120 Members",
    desc: "Volunteer work and networking.",
    email: "rotaract@campus.lk",
    image: "https://images.unsplash.com/vector-1753251798806-d14bf1f13be0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2hlZWx8ZW58MHx8MHx8fDI%3D",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  },
  {
    id: "15",
    name: "Entrepreneur Club",
    category: "Social",
    members: "80 Members",
    desc: "Startups and business ideas.",
    email: "biz@campus.lk",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  },
  {
    id: "16",
    name: "Debate Club",
    category: "Social",
    members: "45 Members",
    desc: "Improve speaking and debating skills.",
    email: "debate@campus.lk",
    image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  },

  // --- EXTRA ---
  {
    id: "17",
    name: "Gaming Club",
    category: "Tech",
    members: "200 Members",
    desc: "Gaming tournaments and fun events.",
    email: "gaming@campus.lk",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },
  {
    id: "18",
    name: "Science Club",
    category: "Academic",
    members: "50 Members",
    desc: "Experiments and science projects.",
    email: "science@campus.lk",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  },
  {
    id: "19",
    name: "Cooking Club",
    category: "Arts",
    members: "35 Members",
    desc: "Cooking and food events.",
    email: "cook@campus.lk",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600",
    tagBg: '#d7e2ff',
    tagText: '#001a40'
  },
  {
    id: "20",
    name: "Environment Club",
    category: "Social",
    members: "60 Members",
    desc: "Green projects and awareness.",
    email: "eco@campus.lk",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    tagBg: '#cfe5ff',
    tagText: '#001d34'
  }
];

const CampusClubs = ({ navigation }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedClub, setSelectedClub] = useState(null);

  const categories = ["All", "Academic", "Arts", "Sports", "Tech"];

  const openClubDetail = (club) => {
    setSelectedClub(club);
    setModalVisible(true);
  };

  const filteredClubs = localClubs.filter((c) => {
    const matchesCategory = activeCategory === "All" || c.category.includes(activeCategory);
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <View style={styles.mainWrapper}>
      <Image source={require('../../../assets/images/background.png')} style={styles.bgImage} />
      
      <Header/>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Search & Header Area */}
        <View style={styles.content}>
          <Text style={styles.headerTitle}>Campus Directory</Text>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#747781" />
            <TextInput
              placeholder="Search clubs and societies..."
              style={styles.searchInput}
              value={searchTerm}
              onChangeText={setSearchTerm}
              placeholderTextColor="#747781"
            />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterWrapper}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.filterBtn, activeCategory === cat && styles.activeFilter]}
                onPress={() => setActiveCategory(cat)}
              >
                <Text style={[styles.filterText, activeCategory === cat && styles.activeFilterText]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Your Clubs (Horizontal) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Clubs</Text>
          <TouchableOpacity><Text style={styles.seeAll}>See all</Text></TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20 }}>
          <View style={styles.myClubCard}>
            <View style={[styles.iconBox, {backgroundColor: '#d7e2ff'}]}><Ionicons name="chatbubbles-outline" size={22} color="#00193c" /></View>
            <Text style={{fontWeight: '700', fontSize: 15, color: '#191c1e'}}>Debate & Speaking</Text>
            <Text style={{fontSize: 12, color: '#747781', marginTop: 4}}>128 Members</Text>
          </View>
          <View style={styles.myClubCard}>
            <View style={[styles.iconBox, {backgroundColor: '#cfe5ff'}]}><Ionicons name="bulb-outline" size={22} color="#00193c" /></View>
            <Text style={{fontWeight: '700', fontSize: 15, color: '#191c1e'}}>Entrepreneurship</Text>
            <Text style={{fontSize: 12, color: '#747781', marginTop: 4}}>340 Members</Text>
          </View>
        </ScrollView>

        {/* Requested Clubs */}
        <Text style={[styles.sectionTitle, {marginLeft: 20, marginTop: 30, marginBottom: 15}]}>Requested Clubs</Text>
        <View style={styles.requestedCard}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={styles.reqIcon}><Ionicons name="code-slash" size={18} color="#00193c" /></View>
            <View>
              <Text style={{fontSize: 14, fontWeight: '700'}}>Data Science Society</Text>
              <Text style={{fontSize: 10, fontWeight: '800', color: '#14629a'}}>PENDING REVIEW</Text>
            </View>
          </View>
          <Ionicons name="ellipsis-vertical" size={18} color="#747781" />
        </View>

        {/* All Organizations */}
        <Text style={[styles.sectionTitle, {marginLeft: 20, marginTop: 30, marginBottom: 15}]}>All Organizations</Text>
        {filteredClubs.map((item) => (
          <TouchableOpacity key={item.id} style={styles.card} onPress={() => openClubDetail(item)}>
            <View style={styles.cardImgWrapper}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={styles.overlay} />
              <View style={styles.cardTopInfo}>
                <View style={[styles.tag, {backgroundColor: item.tagBg}]}><Text style={[styles.tagText, {color: item.tagText}]}>{item.category.toUpperCase()}</Text></View>
                <Text style={styles.title}>{item.name}</Text>
              </View>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.desc} numberOfLines={2}>{item.desc}</Text>
              <View style={styles.cardFooter}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Ionicons name="person-outline" size={14} color="#14629a" />
                  <Text style={{marginLeft: 6, fontWeight: '600', color: '#191c1e'}}>{item.members}</Text>
                </View>
                <TouchableOpacity style={styles.joinBtn} onPress={() => openClubDetail(item)}>
                  <Text style={styles.joinBtnText}>Join Club</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Club Detail Modal */}
      <Modal 
          animationType="fade" 
          transparent={true} 
          visible={modalVisible} 
          onRequestClose={() => setModalVisible(false)}
        >
          <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill}>
            <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
              <View style={styles.modalContent}>
                {selectedClub && (
                  <>
                    <Image source={{ uri: selectedClub.image }} style={styles.modalImage} />
                    <TouchableOpacity style={styles.modalClose} onPress={() => setModalVisible(false)}>
                      <Ionicons name="close" size={24} color="white" />
                    </TouchableOpacity>
                    <View style={styles.modalBody}>
                      <View style={[styles.tag, {backgroundColor: selectedClub.tagBg, marginBottom: 10}]}>
                        <Text style={[styles.tagText, {color: selectedClub.tagText}]}>{selectedClub.category.toUpperCase()}</Text>
                      </View>
                      <Text style={styles.modalTitle}>{selectedClub.name}</Text>
                      <Text style={styles.modalDesc}>{selectedClub.desc}</Text>
                      <View style={styles.contactBox}>
                        <Text style={styles.contactLabel}>CONTACT INFORMATION</Text>
                        <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 8}}>
                          <Feather name="mail" size={14} color="#00193c" />
                          <Text style={{marginLeft: 10, color: '#00193c', fontWeight: '500'}}>{selectedClub.email}</Text>
                        </View>
                      </View>
                      <TouchableOpacity 
                        style={[styles.joinBtn, {paddingVertical: 16, width: '100%'}]} 
                        onPress={() => {setModalVisible(false); Alert.alert("Success", "Request Sent!");}}
                      >
                        <Text style={[styles.joinBtnText, {textAlign: 'center', fontSize: 16}]}>Request to Join</Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}
              </View>
            </Pressable>
          </BlurView>
        </Modal>

      <Navbar activeTab="Clubs" navigation={navigation} />
    </View>
  );
};

export default CampusClubs;