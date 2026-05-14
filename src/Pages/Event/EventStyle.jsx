import { StyleSheet, Dimensions, Platform, StatusBar } from "react-native";

const { width, height } = Dimensions.get("window");
const cardWidth = (width - 48) / 2;

const styles = StyleSheet.create({
  // ─── Base ─────────────────────────────────────────────────────────────────
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  bgImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: width,
    height: height,
    resizeMode: "cover",
  },
  headerFixed: {
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    zIndex: 100,
  },
  scrollContent: {
    paddingTop: 10,
  },

  // ─── Banner ───────────────────────────────────────────────────────────────
  banner: {
    margin: 16,
    borderRadius: 15,
    overflow: "hidden",
    height: 190,
    elevation: 5,
  },
  bannerImage: { width: "100%", height: "100%" },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    padding: 20,
    justifyContent: "flex-end",
  },
  annTag: {
    backgroundColor: "#7EB1F3",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  annText: { color: "#FFFFFF", fontSize: 10, fontWeight: "bold" },
  bannerTitle: { color: "#FFFFFF", fontSize: 24, fontWeight: "bold" },
  bannerSub: { color: "rgba(255, 255, 255, 0.9)", fontSize: 13 },
  
  mapNavBtn: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  backgroundColor: '#ffffff',
  borderWidth: 1,
  borderColor: "#F2F2F7",
  paddingVertical: 20,
  paddingHorizontal: 14,
  borderRadius: 22,
  margin: 16,
  elevation: 3,
},
mapNavBtnText: {
  fontSize: 16,
  fontWeight: '600',
  color: '#000000',
  letterSpacing: 0.2,
},
  // ─── Sections ─────────────────────────────────────────────────────────────
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 15,
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#0D2B55" },
  viewMap: { color: "#1A46BE", fontSize: 13, fontWeight: "600" },


  // ─── Facilities ───────────────────────────────────────────────────────────
  facilityItem: { alignItems: "center", marginRight: 15 },
  facilityIcon: {
    width: 65,
    height: 65,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F2F2F7",
    elevation: 2,
  },
  facilityName: {
    fontSize: 11,
    color: "#636366",
    marginTop: 8,
    fontWeight: "500",
  },

  // ─── Events ───────────────────────────────────────────────────────────────
  eventCard: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 15,
    padding: 12,
    borderWidth: 1,
    borderColor: "#FFF",
    alignItems: "center",
    elevation: 3,
  },
  dateBox: {
    backgroundColor: "#E8F0FE",
    borderRadius: 10,
    width: 55,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
  },
  day: { fontSize: 22, fontWeight: "800", color: "#0D2B55" },
  month: { fontSize: 10, fontWeight: "bold", color: "#0D2B55" },
  eventInfo: { flex: 1, marginLeft: 15 },
  eventTitle: { fontSize: 15, fontWeight: "700", color: "#1C1C1E" },
  locRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  eventLoc: { fontSize: 12, color: "#8E8E93" },

  // ─── Campus Spaces Grid ───────────────────────────────────────────────────
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    justifyContent: "space-between",
  },
  gridCard: {
    width: cardWidth,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#FFF",
    elevation: 3,
  },
  gridImage: { width: "100%", height: 110 },
  gridInfo: { padding: 12 },
  gridTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 4,
  },
  gridDesc: { fontSize: 11, color: "#8E8E93", lineHeight: 14 },

  // ─── Facility Detail Modal ────────────────────────────────────────────────
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 25,
    overflow: "hidden",
    elevation: 10,
  },
  modalImage: { width: "100%", height: 200 },
  closeButton: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    padding: 5,
  },
  modalBody: { padding: 20 },
  modalTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111",
    marginBottom: 8,
  },
  modalDesc: { fontSize: 14, color: "#666", lineHeight: 20, marginBottom: 15 },
  contactBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F4FF",
    padding: 12,
    borderRadius: 15,
    marginBottom: 15,
  },
  contactLabel: { fontSize: 10, fontWeight: "bold", color: "#1A46BE" },
  contactValue: { fontSize: 14, fontWeight: "600", color: "#333" },
  tagContainer: { flexDirection: "row", flexWrap: "wrap" },
  modalTag: {
    backgroundColor: "#F2F2F7",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  modalTagText: { fontSize: 11, color: "#555", fontWeight: "600" },

  // ─── Campus Navigation Map Modal ──────────────────────────────────────────
  mapContainer: {
    flex: 1,
    backgroundColor: "#F8F8FC",
  },
  mapHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 0.5,
    borderBottomColor: "#E5E5EA",
    elevation: 2,
  },
  mapBackBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F2F2F7",
    justifyContent: "center",
    alignItems: "center",
  },
  mapHeaderTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0D2B55",
  },
  mapHeaderSub: {
    fontSize: 12,
    color: "#8E8E93",
    marginTop: 2,
  },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: "#E5E5EA",
    marginBottom: 10,
    elevation: 1,
  },
  navIconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  navName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: 3,
  },
  navSub: {
    fontSize: 12,
    color: "#8E8E93",
  },

  // ─── Video Player Modal ───────────────────────────────────────────────────
  videoContainer: {
    flex: 1,
    backgroundColor: "#000000",
  },
  videoHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  videoBackBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  videoSub: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    marginTop: 2,
  },
  videoPlayer: {
    flex: 1,
    width: "100%",
  },

  // ─── Bottom Nav Wrapper ───────────────────────────────────────────────────
  navWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
});

export default styles;