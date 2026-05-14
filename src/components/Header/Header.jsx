import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { headerStyles } from './HeaderStyle';
import avatar from '../../../assets/images/Menu/avatar.png';

const Header = ({ name, role, profileImage }) => {
  const navigation = useNavigation();

  return (
    <View style={headerStyles.header}>
      <View style={headerStyles.headerRight}>
        <View style={headerStyles.headerTextGroup}>
          <Text style={headerStyles.headerName}>{'Anuja Pramodh'}</Text>
          <Text style={headerStyles.headerRole}>{'Student'}</Text>
        </View>

        {/* Tap avatar OR name to open profile */}
        <TouchableOpacity onPress={() => navigation.navigate('ProfileCard')}>
          <Image
            source={profileImage || avatar}
            style={headerStyles.avatar}
          />
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default Header;