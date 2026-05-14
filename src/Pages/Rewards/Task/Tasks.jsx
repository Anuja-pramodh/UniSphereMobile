import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';

// Styles සහ Components import කිරීම
import { taskStyles } from './TasksStyle'; 
import { rewardStyles } from '../RewardsStyle';
import Header from '../../../components/Header/Header'; 
import Navbar from '../../../components/Navbar/Navbar';

const { width } = Dimensions.get('window');

const Tasks = ({ navigation }) => {


  const handleAction = (taskTitle) => {
    Alert.alert("Task Started", `${taskTitle} Let's get to work!`);
  };

  return (
    <View style={taskStyles.container}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />
      
      {/* 1. Background Image */}
      <Image 
        source={require('../../../../assets/images/background.png')} 
        style={rewardStyles.bgImage} 
      />

      {/* 2. Fixed Header */}
      <View style={rewardStyles.headerFixed}>
        <Header 
          name="Anuja Pramodh" 
          role="Student" 
          profileImage={require('../../../../assets/images/Menu/avatar.png')} 
        />
      </View>

      {/* 3. Main Scrollable Content (මැද කොටස) */}
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={taskStyles.scrollContent}
      >
        
        {/* Hero Banner */}
        <View style={taskStyles.heroCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1541339907198-e08756dee81c?w=800' }} 
            style={taskStyles.heroImg} 
          />
          <View style={taskStyles.heroOverlay}>
            <View style={taskStyles.badge}><Text style={taskStyles.badgeText}>WEEKLY FOCUS</Text></View>
            <Text style={taskStyles.heroTitle}>Advance Your Academic Credit</Text>
            <Text style={taskStyles.heroSub}>Complete community tasks this week to unlock exclusive rewards.</Text>
          </View>
        </View>

        {/* Stats Section */}
        <View style={taskStyles.statsContainer}>
          <View style={taskStyles.mainStatBox}>
            <Text style={taskStyles.statLabel}>Current Standing</Text>
            <View style={taskStyles.pointsRow}>
              <Text style={taskStyles.pointsValue}>2,450</Text>
              <Text style={taskStyles.pointsUnit}>PTS EARNED</Text>
            </View>
          </View>
        </View>

        {/* Section Header */}
        <View style={taskStyles.sectionHeader}>
          <View>
            <Text style={taskStyles.sectionTitle}>Available Tasks</Text>
            <Text style={taskStyles.sectionSub}>Earn rewards by engaging with campus life.</Text>
          </View>
        </View>

        {/* Tasks Grid */}
        <View style={taskStyles.taskGrid}>
          <TaskCard 
            icon="school" 
            points="+50" 
            title="Guest Lecture Series" 
            desc="Attend the symposium at the main auditorium."
            btnText="Check In"
            onPress={() => handleAction("Guest Lecture Series")}
          />
          <TaskCard 
            icon="menu-book" 
            points="+25" 
            title="Deep Work Session" 
            desc="Study for 2 hours at the Central Library."
            btnText="Start Timer"
            onPress={() => handleAction("Deep Work Session")}
          />
          <TaskCard 
            icon="groups" 
            points="+100" 
            title="Join a Student Org" 
            desc="Official registration and first meeting."
            isCompleted={true}
          />
        </View>

      </ScrollView>

      {/* 4. Fixed Navbar (යටම ස්ථාවරව පවතින කොටස) */}
      <Navbar activeTab="Tasks" navigation={navigation} />

    </View>
  );
};

// --- Sub Component: Task Card ---
const TaskCard = ({ icon, points, title, desc, btnText, isCompleted, onPress }) => (
  <View style={[taskStyles.card, isCompleted && taskStyles.completedCard]}>
    <View style={taskStyles.cardTop}>
      <View style={taskStyles.iconCircle}>
        <MaterialIcons name={icon} size={24} color="#00193c" />
      </View>
      <Text style={taskStyles.cardPoints}>{points} pts</Text>
    </View>
    <Text style={taskStyles.cardTitle}>{title}</Text>
    <Text style={taskStyles.cardDesc}>{desc}</Text>
    
    <View style={taskStyles.cardFooter}>
      <View style={taskStyles.statusBadge}>
        <Text style={taskStyles.statusText}>{isCompleted ? "COMPLETED" : "AVAILABLE"}</Text>
      </View>
      {isCompleted ? (
        <MaterialIcons name="check-circle" size={24} color="#22C55E" />
      ) : (
        <TouchableOpacity style={taskStyles.cardBtn} onPress={onPress}>
          <Text style={taskStyles.btnText}>{btnText}</Text>
        </TouchableOpacity>
      )}
    </View>
  </View>
);

export default Tasks;