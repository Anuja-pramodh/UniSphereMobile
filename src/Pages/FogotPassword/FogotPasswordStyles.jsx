import { StyleSheet, Dimensions, Platform } from "react-native";

// Screen එකේ නියමිත මිනුම් ලබා ගැනීම
const { width, height } = Dimensions.get("window");

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },

  bgImage: {
    // පින්තූරය මුළු තිරයම වැසෙන සේ සැකසීම
    position: "absolute",
    width: width,
    height: height,
    top: 0,
    left: 0,
    zIndex: -1, // අන්තර්ගතයට පිටුපසින් තැබීමට
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25, // දෙපසින් ඉඩ තැබීමට
  },

  card: {
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.95)", // මඳක් විනිවිද පෙනෙන ලෙස (Glassmorphism effect)
    borderRadius: 25,
    overflow: "hidden",
    
    // Shadow settings
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 10 },
      },
      android: {
        elevation: 10,
      },
    }),
  },

  header: {
    backgroundColor: "#f0f7ff",
    paddingVertical: 35,
    alignItems: "center",
  },

  iconCircle: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: "#e8f1ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  icon: {
    width: 45,
    height: 45,
    resizeMode: "contain",
  },

  body: {
    padding: 25,
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 10,
    textAlign: "center",
  },

  text: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 25,
  },

  button: {
    flexDirection: "row",
    backgroundColor: "#003366",
    height: 55, // ස්ථාවර උසක් ලබා දීම වඩාත් වෘත්තීය වේ
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },

  buttonIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
    tintColor: "#fff",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  backRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
    paddingBottom: 20, // පහළින් මඳක් ඉඩ තැබීමට
  },

  backIcon: {
    width: 18,
    height: 18,
    marginRight: 8,
    tintColor: "#003366",
  },

  backText: {
    color: "#003366",
    fontWeight: "600",
    fontSize: 14,
  },
});