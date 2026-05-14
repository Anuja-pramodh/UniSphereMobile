import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, Image, SafeAreaView, 
  KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard,
  ActivityIndicator, Alert
} from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome } from '@expo/vector-icons';
import { loginStyles, COLORS } from './LoginStyle';

const Login = ({ navigation }) => {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    if (!studentId.trim() || !password.trim()) {
      Alert.alert("Input Error", "Please enter both ID and Password.");
      return;
    }

    setIsLoading(true);
    Keyboard.dismiss();

    const credentials = {
      admin: { user: "admin", pass: "admin123", target: "AdminDashboard" },
      student: { user: "st001", pass: "123", target: "Home" }
    };

    setTimeout(() => {
      setIsLoading(false);
      if (studentId === credentials.admin.user && password === credentials.admin.pass) {
        navigation.replace(credentials.admin.target);
      } 
      else if (studentId === credentials.student.user && password === credentials.student.pass) {
        navigation.replace(credentials.student.target);
      } 
      else {
        Alert.alert("Login Failed", "Invalid ID or Password.");
      }
    }, 1500);
  };

  return (
    <View style={loginStyles.container}>
      <Image
        source={require('../../../assets/images/background.png')}
        style={loginStyles.bgImage}
      />

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            {/* mainWrapper එකට justifyContent: 'center' තිබිය යුතුය */}
            <View style={[loginStyles.mainWrapper, { justifyContent: 'center', paddingHorizontal: 25 }]}>

              {/* Top Section: Logo centered */}
              <View style={[loginStyles.topSection, { alignItems: 'center', marginBottom: 30 }]}>
                <Image
                  source={require('../../../assets/images/unisphere-logo2.png')}
                  style={loginStyles.logo}
                  resizeMode="contain"
                />
                <Text style={loginStyles.portalText}>Campus Management Portal</Text>
              </View>

              {/* Form Section */}
              <View style={loginStyles.formSection}>
                <Text style={loginStyles.welcomeHeader}>Welcome</Text>
                <Text style={loginStyles.credentialText}>
                  Please enter your credentials to access the portal.
                </Text>

                <View style={loginStyles.inputGroup}>
                  <Text style={loginStyles.inputLabel}>Student / Admin ID</Text>
                  <View style={loginStyles.inputWrapper}>
                    <TextInput
                      style={loginStyles.inputField}
                      placeholder="Enter your ID"
                      placeholderTextColor={COLORS.placeholder}
                      autoCapitalize="none"
                      value={studentId}
                      onChangeText={setStudentId}
                    />
                  </View>
                </View>

                <View style={loginStyles.inputGroup}>
                  <Text style={loginStyles.inputLabel}>Password</Text>
                  <View style={loginStyles.inputWrapper}>
                    <TextInput
                      style={loginStyles.inputField}
                      placeholder="••••••••••"
                      placeholderTextColor={COLORS.placeholder}
                      secureTextEntry={!showPassword}
                      value={password}
                      onChangeText={setPassword}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Ionicons 
                        name={showPassword ? "eye" : "eye-outline"} 
                        size={22} 
                        color={COLORS.placeholder} 
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={loginStyles.optionsRow}>
                  <TouchableOpacity 
                    style={loginStyles.rememberMe} 
                    onPress={() => setRememberMe(!rememberMe)}
                  >
                    <FontAwesome 
                      name={rememberMe ? "check-circle" : "circle-o"} 
                      size={20} 
                      color={rememberMe ? COLORS.primaryBlue : COLORS.placeholder} 
                    />
                    <Text style={loginStyles.rememberText}>Remember me</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                    <Text style={loginStyles.forgotText}>Forgot password?</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity 
                  style={[loginStyles.logInButton, isLoading && { opacity: 0.7 }]} 
                  onPress={handleLogin}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#FFFFFF" />
                  ) : (
                    <Text style={loginStyles.logInButtonText}>Log In</Text>
                  )}
                </TouchableOpacity>

                {/* Bottom Center Aligning */}
                <View style={{ alignItems: 'center', marginTop: 20 }}>
                    <View style={loginStyles.secureRow}>
                      <MaterialIcons name="verified-user" size={16} color={COLORS.secureIcon} />
                      <Text style={loginStyles.secureText}>Secure Institutional Login</Text>
                    </View>

                    <TouchableOpacity onPress={() => navigation.navigate('HelpCenter')}style={{ marginTop: 15 }}>
                        <Text style={loginStyles.helpCenterText}>Help Center</Text>
                    </TouchableOpacity>
                </View>

              </View>
            </View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

export default Login;