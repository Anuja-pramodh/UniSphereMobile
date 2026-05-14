import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

// 1. Screens Import
import Intro from './src/Pages/Intro'; 
import Login from './src/Pages/Login/Login'; 
import Home from './src/Pages/Home/Home';
import Rewards from './src/Pages/Rewards/Rewards'; 
import StudentPortal from './src/Pages/StudentPortal/StudentPortal';


// අමතරව HomeScreen එකේ තිබූ අනෙක් පිටු
import Clubs from './src/Pages/Clubs/Clubs';
import Transit from './src/Pages/Transit/Transit';
import { StackScreen } from 'react-native-screens';
import ForgotPassword from './src/Pages/FogotPassword/FogotPassword';
import HelpCenter from './src/Pages/HelpCenter/HelpCenter';
import Event from './src/Pages/Event/Event';
import Tasks from './src/Pages/Rewards/Task/Tasks';
import CampusNavigation from './src/Pages/Event/CampusNavigation';
import ProfileCard from './src/components/ProfileCard/Profilecard';


const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator 
        initialRouteName="Intro" 
        screenOptions={{
          headerShown: false,
          animationEnabled: true,
          cardStyleInterpolator: ({ current }) => ({
            cardStyle: {
              opacity: current.progress,
            },
          }),
        }}
      >
        {/* Auth & Intro Flow */}
        <Stack.Screen name="Intro" component={Intro} />
        <Stack.Screen name="Login" component={Login} />

        {/* Main App Flow */}
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Rewards" component={Rewards} />
        <Stack.Screen name="StudentPortal" component={StudentPortal} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="HelpCenter" component={HelpCenter} />
        <Stack.Screen name="Tasks" component={Tasks} />
        <Stack.Screen name="Clubs" component={Clubs} />
        <Stack.Screen name="Transit" component={Transit} />
        <Stack.Screen name="Event" component={Event} />
        <Stack.Screen name="CampusNavigation" component={CampusNavigation} />
        <Stack.Screen name="ProfileCard" component={ProfileCard} /> 
      </Stack.Navigator>
    </NavigationContainer>
  );
}

{/*eas update --branch preview --message " update publish"*/}