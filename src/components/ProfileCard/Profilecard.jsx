import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
  ImageBackground,
  Dimensions, // ✅ Added Dimensions import
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import avatar from '../../../assets/images/Menu/avatar.png';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import AntDesign from '@expo/vector-icons/AntDesign';

// ✅ Declare height and width at the top so the styles can find them
const { width, height } = Dimensions.get('window');
const BLUE = '#2563EB';

const ProfileCard = () => {
  const navigation = useNavigation();
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    avatar: avatar,
    studentId: 'st001',
    name: 'Anuja Pramodh',
    email: 'a.pramodh@unisphere.edu',
  });

  const [draft, setDraft] = useState({ ...profile });

  const handleEdit = () => {
    setDraft({ ...profile });
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!draft.name.trim()) {
      Alert.alert('Validation', 'Name cannot be empty.');
      return;
    }
    setProfile({ ...draft });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft({ ...profile });
    setIsEditing(false);
  };

  return (
    <ImageBackground 
      source={require('../../../assets/images/background.png')} 
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topBar}>
          <View style={{ width: 36 }} />
          <Text style={styles.topBarTitle}>My Profile</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <View style={styles.avatarWrapper}>
              <Image source={profile.avatar} style={styles.avatar} />
            </View>

            <Text style={styles.name}>{"User Profile"}</Text>

            <View style={styles.infoSection}>
              <InfoRow
                icon={<AntDesign name="idcard" size={24} color="black" />}
                label="STUDENT ID"
                value={isEditing ? draft.studentId : profile.studentId}
                editable={false}
                mono
                note={isEditing ? '(cannot be changed)' : null}
              />
              <Divider />
              <InfoRow
                icon={<FontAwesome6 name="building-columns" size={24} color="black" />}
                label="Full Name"
                value={isEditing ? draft.name : profile.name}
                editable={isEditing}
                onChangeText={v => setDraft(d => ({ ...d, name: v }))}
              />
              <Divider />
              <InfoRow
                icon={<AntDesign name="compass" size={24} color="black" />}
                label="UNIVERSITY EMAIL"
                value={isEditing ? draft.email : profile.email}
                editable={false}
                note={isEditing ? '(cannot be changed)' : null}
              />
              <Divider />
            </View>

            {isEditing ? (
              <View style={styles.actionRow}>
                <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel} activeOpacity={0.8}>
                  <Text style={styles.cancelBtnText}>CANCEL</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.85}>
                  <Text style={styles.saveBtnText}>SAVE</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={styles.editBtn} onPress={handleEdit} activeOpacity={0.85}>
                <Text style={styles.editBtnText}>EDIT PROFILE</Text>
              </TouchableOpacity>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

/* ── Sub-components ── */
const InfoRow = ({ icon, label, value, editable, onChangeText, mono, note }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoIcon}>{icon}</Text>
    <View style={styles.infoText}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        {note && <Text style={styles.noteText}>{note}</Text>}
      </View>
      {editable ? (
        <TextInput
          style={[styles.infoInput, mono && styles.mono]}
          value={value}
          onChangeText={onChangeText}
        />
      ) : (
        <Text style={[styles.infoValue, mono && styles.mono]}>{value}</Text>
      )}
    </View>
  </View>
);

const Divider = () => <View style={styles.divider} />;

/* ── Styles ── */
const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: width,   // ✅ Now safe because height/width are defined at the top
    height: height, // ✅ Now safe
  },
  safeArea: { 
    flex: 1, 
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 4,
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E3A5F',
    letterSpacing: 0.5,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: { fontSize: 16, color: '#334155', fontWeight: '700' },
  scroll: {
    flexGrow: 1, alignItems: 'center',
    paddingVertical: 16, paddingHorizontal: 20,
  },
  card: {
    width: '100%', maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 28, paddingBottom: 32, paddingTop: 20,
    alignItems: 'center',
    shadowColor: '#93C5FD',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3, shadowRadius: 20, elevation: 8,
  },
  avatarWrapper: {
    width: 110, height: 110, borderRadius: 55,
    borderWidth: 3, borderColor: '#E2E8F0',
    overflow: 'hidden', marginBottom: 16,
    elevation: 5,
  },
  avatar: { width: '100%', height: '100%' },
  name: {
    fontSize: 26, fontWeight: '700', color: '#0F172A',
    marginBottom: 24, letterSpacing: 0.3,
  },
  infoSection: { width: '100%', marginBottom: 20, gap: 20 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 12 },
  infoIcon: { fontSize: 20, marginRight: 14, marginTop: 2 },
  infoText: { flex: 1 },
  infoLabel: {
    fontSize: 11, fontWeight: '700', color: '#64748B',
    letterSpacing: 1.2, marginBottom: 3,
  },
  infoValue: { fontSize: 15, color: '#1E293B', fontWeight: '500' },
  infoInput: {
    fontSize: 15, color: '#1E293B', fontWeight: '500',
    borderBottomWidth: 1.5, borderBottomColor: BLUE,
    paddingBottom: 2,
  },
  mono: { fontFamily: 'monospace', fontSize: 16, color: '#1E293B' },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginLeft: 34 },
  noteText: { fontSize: 10, color: '#94A3B8', fontStyle: 'italic' },
  editBtn: {
    width: '65%', backgroundColor: '#0F172A',
    paddingVertical: 15, borderRadius: 12, alignItems: 'center',
  },
  editBtnText: { color: '#FFF', fontSize: 13, fontWeight: '700', letterSpacing: 1.5 },
  actionRow: { flexDirection: 'row', gap: 12, width: '100%' },
  cancelBtn: {
    flex: 1, borderWidth: 1.5, borderColor: '#CBD5E1',
    paddingVertical: 14, borderRadius: 12, alignItems: 'center',
  },
  cancelBtnText: { color: '#64748B', fontSize: 13, fontWeight: '700', letterSpacing: 1.2 },
  saveBtn: {
    flex: 1, backgroundColor: BLUE,
    paddingVertical: 14, borderRadius: 12, alignItems: 'center',
  },
  saveBtnText: { color: '#FFF', fontSize: 13, fontWeight: '700', letterSpacing: 1.5 },
});

export default ProfileCard;