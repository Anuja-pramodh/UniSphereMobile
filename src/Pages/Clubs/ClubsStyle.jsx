import { StyleSheet, Dimensions, Platform } from "react-native";

const { width, height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  mainWrapper: {
    flex: 1,
    backgroundColor: "#f7f9fb",
  },
  bgImage: {
    position: "absolute",
    width: width,
    height: height,
    top: 0,
    left: 0,
  },
  content: {
    paddingHorizontal: 20,
    marginTop: 15,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#00193c",
    letterSpacing: -0.5,
    marginBottom: 5,
  },

  // Search
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#eceef0",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 52,
    marginTop: 10,
  },
  searchInput: {
    flex: 1,
    color: "#191c1e",
    fontSize: 15,
    marginLeft: 10,
  },

  // Filters
  filterWrapper: {
    marginTop: 20,
    marginBottom: 10,
  },
  filterBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 50,
    backgroundColor: "#eceef0",
    marginRight: 10,
  },
  activeFilter: { backgroundColor: "#00193c" },
  filterText: { color: "#43474f", fontWeight: "600" },
  activeFilterText: { color: "#FFFFFF" },

  // Sections Header
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 20, fontWeight: "800", color: "#00193c" },
  seeAll: { color: "#14629a", fontWeight: "600", fontSize: 14 },

  // Your Clubs (Horizontal)
  myClubCard: {
    width: 180,
    backgroundColor: "#ffffff80",
    borderRadius: 18,
    padding: 20,
    marginRight: 15,
    elevation: 4,
    shadowColor: "#191c1e",
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  // Requested Clubs
  requestedCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f2f4f6",
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 16,
  },
  reqIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#e0e3e5",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  // Main Card
  card: {
    backgroundColor: "#f2f4f6",
    marginHorizontal: 20,
    borderRadius: 20,
    marginBottom: 20,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  cardImgWrapper: { height: 190, position: "relative" },
  image: { width: "100%", height: "100%", backgroundColor: "#e0e3e5" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  cardTopInfo: { position: "absolute", bottom: 15, left: 15, right: 15 },
  cardBody: { padding: 20 },
  title: { fontSize: 24, fontWeight: "800", color: "#FFFFFF" },
  desc: { fontSize: 14, color: "#43474f", lineHeight: 22, marginBottom: 20 },

  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 4,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  tagText: { fontSize: 10, fontWeight: "800" },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  joinBtn: {
    backgroundColor: "#00193c",
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 50,
  },
  joinBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 },

  // Modal / Popup
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 28,
    overflow: "hidden",
  },
  modalImage: { width: "100%", height: 220 },
  modalClose: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 6,
    borderRadius: 20,
  },
  modalBody: { padding: 25 },
  modalTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#00193c",
    marginBottom: 8,
  },
  modalDesc: {
    fontSize: 15,
    color: "#43474f",
    lineHeight: 24,
    marginBottom: 20,
  },
  contactBox: {
    backgroundColor: "#f7f9fb",
    padding: 15,
    borderRadius: 12,
    marginBottom: 25,
  },
  contactLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#747781",
    letterSpacing: 1,
  },
});
