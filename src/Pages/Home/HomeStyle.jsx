import { StyleSheet, Dimensions } from 'react-native';

// 1. Extract device dimensions to fix the 'width/height' ReferenceError
const { width, height } = Dimensions.get('window');

export const COLORS = {
  primaryBlue: '#0D2B55',
  white: '#FFFFFF',
  background: '#F5F6FA',
  textMain: '#000000',
  textSecondary: 'rgba(0,0,0,0.5)',
  border: 'rgba(0,0,0,0.08)',
  // Added a glass-effect white for transparent sections
  glassWhite: 'rgba(255, 255, 255, 0.85)', 
};

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width, 
    height: height,
    resizeMode: 'cover',
  },
  welcomeSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 14,
    // Transparent so the background image shows through
    backgroundColor: 'transparent', 
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textMain,
  },
  dateText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  academicCard: {
    backgroundColor: COLORS.primaryBlue,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 18,
    padding: 20,
    // Add shadow so it sits on top of the background image
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  academicTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: 8,
  },
  academicDesc: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    lineHeight: 19,
    marginBottom: 16,
  },
  portalButton: {
    backgroundColor: COLORS.white,
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  portalButtonText: {
    color: COLORS.primaryBlue,
    fontWeight: '700',
  },
  featureList: {
    marginTop: 16,
    paddingHorizontal: 16,
    gap: 12,
  },
  featureCard: {
    backgroundColor: COLORS.glassWhite, // Semi-transparent card
    borderRadius: 14,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  featureImage: {
    width: 90,
    height: 90,
  },
  featureText: {
    flex: 1,
    padding: 14,
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textMain,
  },
  featureDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});