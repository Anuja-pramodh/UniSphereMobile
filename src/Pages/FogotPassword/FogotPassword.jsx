import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./FogotPasswordStyles";

import bgImage from "../../../assets/images/background.png";
import resetIcon from "../../../assets/images/FogotPassword/reseticon.png";
import contactIcon from "../../../assets/images/FogotPassword/contacticon.png";
import returnArrow from "../../../assets/images/FogotPassword/returnarrow.png";

const ForgotPassword = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.screen}>

      {/* Background */}
      <ImageBackground source={bgImage} style={styles.bgImage}>

        {/* Center Container */}
        <View style={styles.center}>

          {/* Card */}
          <View style={styles.card}>

            {/* Top Icon Area */}
            <View style={styles.header}>
              <View style={styles.iconCircle}>
                <Image source={resetIcon} style={styles.icon} />
              </View>
            </View>

            {/* Content */}
            <View style={styles.body}>
              <Text style={styles.title}>Reset Your Password</Text>

              <Text style={styles.text}>
                For security reasons, password resets are handled centrally.
                Please contact the UniSphere Help Service to verify your identity
                and restore access to your account.
              </Text>

              {/* Button */}
              <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("HelpCenter")}
              >
                <Image source={contactIcon} style={styles.buttonIcon} />
                <Text style={styles.buttonText}>Contact Help Service</Text>
              </TouchableOpacity>

              {/* Back */}
              <TouchableOpacity
                style={styles.backRow}
                onPress={() => navigation.navigate("Login")}
              >
                <Image source={returnArrow} style={styles.backIcon} />
                <Text style={styles.backText}>Return to Login</Text>
              </TouchableOpacity>

            </View>
          </View>

        </View>

      </ImageBackground>
    </SafeAreaView>
  );
};

export default ForgotPassword;