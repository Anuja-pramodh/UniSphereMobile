import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  header: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },
  mapWrapper: {
    width: width - 32,
    height: 250,
    alignSelf: "center",
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#E5E7EB",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    marginBottom: 20,
  },
  webview: {
    flex: 1,
  },
  mapOverlay: {
    position: 'absolute',                   
    backgroundColor: '#000000', 
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderBottomRightRadius: 24,  
    zIndex: 99,        
    elevation: 5,     
  },
  overlayText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },

  listContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1.5,
    borderColor: "#F3F4F6",
  },
  cardActive: {
    borderColor: "#3B82F6",
    backgroundColor: "#F0F7FF",
  },
  cardLeft: {
    flex: 1,
    paddingRight: 10,
  },
  routeName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
  },
  routeSub: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 4,
  },
  cardRight: {
    alignItems: "flex-end",
  },
  timeLabel: {
    fontSize: 14,
    fontWeight: "800",
    color: "#3B82F6",
    marginBottom: 6,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeActive: { backgroundColor: "#DBEAFE" },

  badgeText: { fontSize: 10, fontWeight: "900" },
  textActive: { color: "#1D4ED8" },
  textInactive: { color: "#9CA3AF" },
});