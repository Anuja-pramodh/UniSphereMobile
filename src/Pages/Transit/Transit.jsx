import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image, StyleSheet, Dimensions } from "react-native";
import { WebView } from "react-native-webview";
import { SafeAreaView } from "react-native-safe-area-context";


// Components Import කිරීම
import Header from "../../components/Header/Header"; 
import Navbar from "../../components/Navbar/Navbar";
import { styles } from "./TransitStyle";

const { width, height } = Dimensions.get("window");

const ROUTES = [
  {
    name: "CINEC → Gampaha Town",
    sub: "Via Sudarshana Mw · Balummahara",
    mapUrl: "https://www.google.com/maps/embed/v1/directions?key=AIzaSyB4VW2nE5ku0blzZSqg2mlA6AJtgiDnYro&origin=CINEC+Campus,+Malabe,+Sri+Lanka&destination=Gampaha+Town,+Sri+Lanka&waypoints=Keells+-+Pittugala,+296+Kaduwela+Rd,+Malabe,+Sri+Lanka&avoid=highways", 
  },
  {
    name: "CINEC → Malabe Town",
    sub: "Short campus shuttle",
    mapUrl: "https://www.google.com/maps/embed/v1/directions?key=AIzaSyB4VW2nE5ku0blzZSqg2mlA6AJtgiDnYro&origin=CINEC+Campus+Car+Park,+Malabe&destination=Malabe+Public+Bus+Stand,+Malabe&waypoints=CINEC+International+Hotel+School,+Malabe&avoid=highways" 
  },
  {
    name: "CINEC → Colombo",
    sub: "Malabe · Battaramulla · Colombo Fort",
    mapUrl: "https://www.google.com/maps/embed/v1/directions?key=AIzaSyB4VW2nE5ku0blzZSqg2mlA6AJtgiDnYro&origin=CINEC+Campus+car+park,+Malabe,+Sri+Lanka&destination=Fort,+Colombo,+Sri+Lanka&waypoints=Malabe+Public+Bus+Stand,+Malabe,+Sri+Lanka|Battaramulla+Junction+Bus+Station,+Battaramulla,+Sri+Lanka|Bus+Stop,+Colombo,+Sri+Lanka&avoid=highways"
  },
];

export default function Transit({ navigation }) {
  const [activeRoute, setActiveRoute] = useState(0);

  // iframe code for the WebView
  const mapHTML = `
    <html>
      <body style="margin:0; padding:0; background-color: #f0f0f0;">
        <iframe 
          width="100%" 
          height="100%" 
          frameborder="0" 
          style="border:0; width:100vw; height:100vh;" 
          src="${ROUTES[activeRoute].mapUrl}" 
          allowfullscreen>
        </iframe>
      </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <Image source={require('../../../assets/images/background.png')} style={customStyles.bgImage} />
      
      <Header/>

      <View style={styles.header}>
        <Text style={styles.title}>Transit & Navigation</Text>
        <Text style={styles.subtitle}>Real-time campus shuttle tracking</Text>
      </View>

      {/* 3. MAP SECTION */}
      <View style={styles.mapWrapper}>
        <WebView
          originWhitelist={['*']}
          source={{ html: mapHTML }}
          style={styles.webview}
          startInLoadingState={true}
        />
        <View style={styles.mapOverlay}>
          <Text style={styles.overlayText}>ROUTE INFO</Text>
        </View>
      </View>

      {/* 4. LIST SECTION */}
      <ScrollView 
        style={styles.listContainer} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {ROUTES.map((route, i) => (
          <TouchableOpacity
            key={i}
            activeOpacity={0.8}
            style={[styles.card, i === activeRoute && styles.cardActive]}
            onPress={() => setActiveRoute(i)}
          >
            <View style={styles.cardLeft}>
              <Text style={styles.routeName}>{route.name}</Text>
              <Text style={styles.routeSub}>{route.sub}</Text>
            </View>

            <View style={styles.cardRight}>
              <Text style={styles.timeLabel}>{route.time}</Text>
              <View style={[styles.badge, route.status === "active" ? styles.badgeActive : styles.badgeInactive]}>
                <Text style={[styles.badgeText, route.status === "active" ? styles.textActive : styles.textInactive]}>
                  {route.label}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 5. BOTTOM NAVBAR */}
      <Navbar activeTab="Transit" navigation={navigation} />
    </View>
  );
}

const customStyles = StyleSheet.create({
    bgImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width,
    height: height,
    resizeMode: "cover",
  },
});
