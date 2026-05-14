import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Linking,
  ScrollView,
  StatusBar,
} from 'react-native';
import { styles } from './HelpCenterStyles';

// පින්තූර කැඳවීම (ඔබ ලබා දුන් Paths)
const bgImage = require('../../../assets/images/background.png');
const phoneIcon = require('../../../assets/images/HelpCenter/phone-icon.png');
const emailIcon = require('../../../assets/images/HelpCenter/mail-icon.png');

const HelpCenter = ({ navigation }) => {
  
  const handleContact = (url) => {
    Linking.openURL(url).catch((err) =>
      console.error('Could not open link', err)
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#002855" />
      
      {/* Background Image - Full Screen */}
      <Image source={bgImage} style={styles.bgImage} />

      {/* Blue Header Section */}
      <View style={styles.helpHeader}>
        <SafeAreaView>
          <Text style={styles.headerTitle}>Unisphere Support Center</Text>
          <Text style={styles.headerSubtitle}>
            Search our knowledge base for guides, tutorials, and troubleshooting
            tips to make the most of your learning experience.
          </Text>
        </SafeAreaView>
      </View>

      {/* Body Content - One Page Fit */}
      <ScrollView
        contentContainerStyle={styles.helpBody}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Intro */}
        <View style={styles.intro}>
          <Text style={styles.introTitle}>Need help?</Text>
          <Text style={styles.introSubtitle}>
            Our support team is available around the clock to assist you with
            any questions or issues you might have.
          </Text>
        </View>

        {/* Campus Hotline Card */}
        <View style={styles.supportCard}>
          <View style={styles.iconCircle}>
            <Image source={phoneIcon} style={styles.iconImg} />
          </View>
          <Text style={styles.cardTitle}>Campus Hotline</Text>
          <Text style={styles.cardDesc}>Available 24/7 for urgent technical assistance.</Text>
          <TouchableOpacity onPress={() => handleContact('tel:18005550199')}>
            <Text style={styles.contactLink}>1-800-555-0199</Text>
          </TouchableOpacity>
        </View>

        {/* Email Support Card */}
        <View style={[styles.supportCard, styles.supportCardAlt]}>
          <View style={styles.iconCircle}>
            <Image source={emailIcon} style={styles.iconImg} />
          </View>
          <Text style={styles.cardTitle}>Email Support</Text>
          <Text style={styles.cardDesc}>Get a response from our agents within 2 hours.</Text>
          <TouchableOpacity onPress={() => handleContact('mailto:support@campushub.edu')}>
            <Text style={styles.contactLink}>support@campushub.edu</Text>
          </TouchableOpacity>
        </View>

        {/* Return to Login */}
        <TouchableOpacity
          style={styles.returnBtn}
          onPress={() => navigation?.navigate('Login')}
        >
          <Text style={styles.returnBtnText}>Return to Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default HelpCenter;