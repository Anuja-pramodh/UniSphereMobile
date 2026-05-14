import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity,styles } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Components සහ Styles
import Navbar from '../../components/Navbar/Navbar';
import Header from '../../components/Header/Header'; 
import { rewardStyles } from './RewardsStyle';

const Rewards = ({ navigation }) => {
  return (
    <View style={rewardStyles.container}>
      <Image source={require('../../../assets/images/background.png')} style={rewardStyles.bgImage} />
      
      <Header/>

      {/* SafeAreaView එකෙන් top edge එක අයින් කරලා තියෙන්නේ සුදු පටිය මැකීමට */}
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <View style={rewardStyles.mainWrapper}>
          
          <ScrollView 
            showsVerticalScrollIndicator={false} 
            contentContainerStyle={rewardStyles.scrollPadding}
          >
            {/* --- Point Balance Card (Hero Section) --- */}
            <View style={rewardStyles.heroSection}>
              <LinearGradient
                colors={['#00193c', '#002d62']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={rewardStyles.mainCard}
              >
                <Text style={rewardStyles.cardTitle}>Check-in & Rewards</Text>
                <Text style={rewardStyles.cardSubtitle}>Good morning, Anuja. Ready for today's sessions?</Text>
                
                <View style={rewardStyles.balanceBox}>
                  <Text style={rewardStyles.balanceLabel}>Current Balance</Text>
                  <View style={rewardStyles.balanceRow}>
                    <Text style={rewardStyles.balanceValue}>2,450</Text>
                    <Text style={rewardStyles.balanceUnit}>pts</Text>
                  </View>
                </View>

                {/* Quick Actions */}
                <View style={rewardStyles.actionRow}>
                  <TouchableOpacity style={rewardStyles.primaryAction}onPress={() => navigation.navigate('')} >
                    <MaterialCommunityIcons name="qrcode-scan" size={18} color="#001d34" />
                    <Text style={rewardStyles.primaryActionText}>Check-in</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={rewardStyles.secondaryAction}
                    onPress={() => navigation.navigate('Tasks')} >
                    <Text style={rewardStyles.secondaryActionText}>Tasks</Text>
                  </TouchableOpacity>
                </View>
                
                <View style={rewardStyles.accentCircle} />
              </LinearGradient>
            </View>

            {/* --- Redeem Section Header --- */}
            <View style={rewardStyles.sectionHeader}>
              <View>
                <Text style={rewardStyles.sectionTitle}>Featured Rewards</Text>
                <Text style={rewardStyles.sectionSub}>Exclusive offers for achievements</Text>
              </View>
              <TouchableOpacity><Text style={rewardStyles.seeAll}>See all</Text></TouchableOpacity>
            </View>

            {/* --- Rewards List --- */}
            <RewardCard 
              category="CAMPUS DINING" 
              name="Free Campus Coffee" 
              cost="200" 
              img="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400"
            />

            <RewardCard 
              category="MERCHANDISE" 
              name="University Hoodie" 
              cost="1,500" 
              img="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400"
              isLocked={true}
            />

            {/* --- Recent Activity Section --- */}
            <Text style={rewardStyles.activityHeader}>Recent Activity</Text>
            <View style={rewardStyles.activityContainer}>
              <ActivityItem 
                title="Lecture: Advanced Algorith..." 
                date="Today, 09:30 AM" 
                pts="+50 pts" 
                icon="check" 
                color="#DCFCE7" 
                iconColor="#22C55E" 
              />
              <ActivityItem 
                title="Library Check-in" 
                date="Yesterday, 02:15 PM" 
                pts="+25 pts" 
                icon="book-open-variant" 
                color="#EFF6FF" 
                iconColor="#3B82F6" 
              />
            </View>
          </ScrollView>

          {/* Bottom Navbar */}
        </View>
      </SafeAreaView>
      <Navbar activeTab="Rewards" navigation={navigation} />
    </View>
  );
};

// --- Sub-components ---
const RewardCard = ({ category, name, cost, img, isLocked }) => (
  <TouchableOpacity style={rewardStyles.card} activeOpacity={0.8}>
    <Image source={{ uri: img }} style={rewardStyles.rewardImg} />
    <View style={rewardStyles.cardContent}>
      <View style={rewardStyles.tag}><Text style={rewardStyles.tagText}>{category}</Text></View>
      <Text style={rewardStyles.cardName}>{name}</Text>
      <Text style={rewardStyles.cardCost}>{cost} pts</Text>
    </View>
    <View style={rewardStyles.actionIconBox}>
      <MaterialIcons name={isLocked ? "lock" : "chevron-right"} size={20} color={isLocked ? "#747781" : "#00193c"} />
    </View>
  </TouchableOpacity>
);

const ActivityItem = ({ title, date, pts, icon, color, iconColor }) => (
  <View style={rewardStyles.activityItem}>
    <View style={[rewardStyles.activityIconBox, { backgroundColor: color }]}>
      <MaterialCommunityIcons name={icon} size={20} color={iconColor} />
    </View>
    <View style={{ flex: 1, marginLeft: 12 }}>
      <Text style={rewardStyles.activityTitle} numberOfLines={1}>{title}</Text>
      <Text style={rewardStyles.activityDate}>{date}</Text>
    </View>
    <Text style={[rewardStyles.activityPoints, { color: pts.startsWith('+') ? '#22C55E' : '#EF4444' }]}>
      {pts}
    </Text>
  </View>
);

export default Rewards;