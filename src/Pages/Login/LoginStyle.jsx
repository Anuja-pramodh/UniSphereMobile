import { Dimensions, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
  primaryBlue: '#0D2B55',
  accentBlue: '#5BB8D4',
  textMain: 'rgba(0, 0, 0, 0.8)',
  textSecondary: 'rgba(0, 0, 0, 0.5)',
  placeholder: 'rgba(0, 0, 0, 0.3)',
  border: 'rgba(0, 0, 0, 0.1)',
  white: '#FFFFFF',
  secureIcon: '#C9A227',
};

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    resizeMode: 'cover',
  },
  mainWrapper: {
    flex: 1,
    paddingHorizontal: width * 0.08,
  },

  // ── Top Branding ──
  topSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
    paddingBottom: 5,
  },
  logo: {
    width: width * 0.4,
    height: width * 0.4,
    resizeMode: 'contain',
    resizeMethod: 'resize',
  },
  portalText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: -15,
    letterSpacing: 0.3,
    marginBottom:20,
  },

  // ── Login Form ──
  formSection: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  welcomeHeader: {
    fontSize: 30,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 4,
  },
  credentialText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textMain,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    height: 56,
    paddingHorizontal: 16,
  },
  inputField: {
    flex: 1,
    fontSize: 15,
    color: '#000000',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 18,
  },
  rememberMe: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rememberText: {
    color: COLORS.textSecondary,
    marginLeft: 8,
    fontSize: 14,
  },
  forgotText: {
    color: COLORS.primaryBlue,
    fontWeight: '700',
    fontSize: 14,
  },
  logInButton: {
    backgroundColor: COLORS.primaryBlue,
    height: 58,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    elevation: 3,
  },
  logInButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
  },

  // ── OR Divider ──
  orText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: 12,
  },

  // ── Create Account ──
  createAccount: {
    textAlign: 'center',
    color: '003366',
    fontWeight: '700',
    fontSize: 15,
    marginBottom: 25,
  },

  // ── Secure Row ──
  secureRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 12,
  },
  secureText: {
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 6,
  },

  // ── Help Center ──
  helpCenterText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontSize: 13,
    paddingBottom: 10,
  },
});