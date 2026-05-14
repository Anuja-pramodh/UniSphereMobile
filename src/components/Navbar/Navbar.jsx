import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons'; // MaterialIcons ain kara
import { navStyles } from './NavbarStyle';

const Navbar = ({ activeTab = 'Home' }) => {
  const navigation = useNavigation();

  const handleNav = (screenName) => {
    navigation.navigate(screenName);
  };

  return (
    <View style={navStyles.bottomNav}>
      {/* Rewards Tab */}
      <TouchableOpacity 
        style={navStyles.navItem} 
        onPress={() => handleNav('Rewards')}
      >
        <FontAwesome5 
          name="gift" 
          size={20} 
          color={activeTab === 'Rewards' ? '#1A46BE' : '#AAAAAA'} 
        />
        <Text style={[navStyles.navLabel, activeTab === 'Rewards' && navStyles.navLabelActive]}>
          Rewards
        </Text>
      </TouchableOpacity>
      
      {/* Clubs Tab */}
      <TouchableOpacity style={navStyles.navItem} onPress={() => handleNav('Clubs')}>
        <Ionicons 
          name={activeTab === 'Clubs' ? "people" : "people-outline"} 
          size={22} 
          color={activeTab === 'Clubs' ? '#1A46BE' : '#AAAAAA'} 
        />
        <Text style={[navStyles.navLabel, activeTab === 'Clubs' && navStyles.navLabelActive]}>
          Clubs
        </Text>
      </TouchableOpacity>

      {/* Home Tab */}
      <TouchableOpacity style={navStyles.navItem} onPress={() => handleNav('Home')}>
        <Ionicons 
          name={activeTab === 'Home' ? "home" : "home-outline"} 
          size={24} 
          color={activeTab === 'Home' ? '#1A46BE' : '#AAAAAA'} 
        />
        <Text style={[navStyles.navLabel, activeTab === 'Home' && navStyles.navLabelActive]}>
          Home
        </Text>
      </TouchableOpacity>

      {/* Transit Tab */}
      <TouchableOpacity style={navStyles.navItem} onPress={() => handleNav('Transit')}>
        <Ionicons 
          name={activeTab === 'Transit' ? "bus" : "bus-outline"} 
          size={22} 
          color={activeTab === 'Transit' ? '#1A46BE' : '#AAAAAA'} 
        />
        <Text style={[navStyles.navLabel, activeTab === 'Transit' && navStyles.navLabelActive]}>
          Transit
        </Text>
      </TouchableOpacity>

      {/* Events Tab - Fixed Icons */}
      <TouchableOpacity style={navStyles.navItem} onPress={() => handleNav('Event')}>
        <Ionicons 
          name={activeTab === 'Event' ? "calendar" : "calendar-outline"} 
          size={22} 
          color={activeTab === 'Event' ? '#1A46BE' : '#AAAAAA'} 
        />
        <Text style={[navStyles.navLabel, activeTab === 'Event' && navStyles.navLabelActive]}>
          Event
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Navbar;