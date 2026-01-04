import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
  TouchableOpacity
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as DocumentPicker from "expo-document-picker";
import { API_URL } from "../config";
import { Ionicons } from "@expo/vector-icons";
import commonStyles, { commonColors } from '../styles/commonStyles';


const COLORS = {
  primary: "#3d1e00",
  secondary: "#ffe358"
};

/* ---------- Date Picker Card ---------- */
function DateCard({ icon, label, value, onChange }) {
  const [open, setOpen] = useState(false);
  const displayValue = value || "Pick Date";

  if (Platform.OS === "web") {
    return (
      <View style={styles.dateCard}>
        <Ionicons name={icon} size={20} color={COLORS.primary} />
        <TextInput
          placeholder={label}
          style={[styles.dateText, { flex: 1 }]}
          value={value}
          onChangeText={onChange}
          type="date"
        />
      </View>
    );
  }

  return (
    <TouchableOpacity style={styles.dateCard} onPress={() => setOpen(true)}>
      <Ionicons name={icon} size={20} color={COLORS.primary} />
      <Text style={styles.dateText}>{`${label}: ${displayValue}`}</Text>
      {open && (
        <DateTimePicker
          mode="date"
          display="default"
          value={value ? new Date(value) : new Date()}
          onChange={(_, d) => {
            setOpen(false);
            if (d) onChange(d.toISOString().substring(0, 10));
          }}
        />
      )}
    </TouchableOpacity>
  );
}

/* ---------- Radio Group ---------- */
function RadioGroup({ label, options, value, onChange }) {
  return (
    <View style={{ marginBottom: 10 }}>
      <Text style={{ fontWeight: "bold", marginBottom: 4 }}>{label}</Text>
      <View style={{ flexDirection: "row" }}>
        {options.map((opt) => (
          <TouchableOpacity
            key={opt}
            style={styles.radioOption}
            onPress={() => onChange(opt)}
          >
            <Ionicons
              name={value === opt ? "radio-button-on" : "radio-button-off"}
              size={20}
              color={value === opt ? COLORS.primary : "#555"}
            />
            <Text style={{ marginLeft: 4 }}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

/* ---------- File Card ---------- */
function FileCard({ label, icon, file, onPick }) {
  return (
    <TouchableOpacity style={styles.fileCard} onPress={onPick}>
      <Ionicons name={icon} size={24} color="#fff" />
      <Text style={styles.fileCardLabel}>{label}</Text>
      {file?.name && <Text style={styles.fileName}>{file.name}</Text>}
    </TouchableOpacity>
  );
}

export default function AddClient({ navigation }) {
  const today = new Date().toISOString().substring(0, 10);
  const [form, setForm] = useState({
    name: "",
    gender: "Male",
    dob: "",
    id_card_no: "",
    blood_group: "",
    bank_ac_no: "",
    ifsc: "",
    permanent_location: "",
    current_location: "",
    telephone: "",
    mobile: "",
    email: "",
    password: "",
    confirm_password: "",
    designation: "",
    account_type: "Client",
    status: "Active",
    join_date: today
  });

  const [photo, setPhoto] = useState(null);
  const [aadhaar, setAadhaar] = useState(null);
  const [pan, setPan] = useState(null);
  const [resume, setResume] = useState(null);

  const pickFile = async (setter) => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: ["image/*", "application/pdf"]
      });
      if (res.type !== "cancel") {
        const asset = res.assets ? res.assets[0] : res;
        setter({
          uri: asset.uri,
          name: asset.name ?? "file",
          mimeType: asset.mimeType ?? "application/octet-stream"
        });
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Picker error");
    }
  };

  const submit = async () => {
    if (!form.name || !form.email) {
      Alert.alert("Validation", "Name & Email are required");
      return;
    }
    if (form.password !== form.confirm_password) {
      Alert.alert("Validation", "Passwords do not match");
      return;
    }
    if (!photo?.uri || !aadhaar?.uri || !pan?.uri || !resume?.uri) {
      Alert.alert("Validation", "Please upload Photo, Aadhaar, PAN and Resume");
      return;
    }

    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, v));
    body.append("photoUpload", { uri: photo.uri, name: photo.name, type: photo.mimeType });
    body.append("aadhaar", { uri: aadhaar.uri, name: aadhaar.name, type: aadhaar.mimeType });
    body.append("pan", { uri: pan.uri, name: pan.name, type: pan.mimeType });
    body.append("resume", { uri: resume.uri, name: resume.name, type: resume.mimeType });

    try {
      const r = await fetch(`${API_URL}/ClientSave.php`, { method: "POST", body });
      const j = await r.json();
      if (j.success) {
        Alert.alert("Success", j.message || "Client added");
        navigation.goBack();
      } else {
        Alert.alert("Error", Array.isArray(j.errors) && j.errors.length
          ? j.errors.join("\n")
          : j.message || "Failed");
      }
    } catch (e) {
      console.log(e);
      Alert.alert("Network error");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput style={styles.input} placeholder="Name"
        value={form.name} onChangeText={v => setForm({ ...form, name: v })} />
      <TextInput style={styles.input} placeholder="Email"
        value={form.email} keyboardType="email-address"
        onChangeText={v => setForm({ ...form, email: v })} />

      <RadioGroup
        label="Gender"
        options={["Male", "Female", "Other"]}
        value={form.gender}
        onChange={(v) => setForm({ ...form, gender: v })}
      />

      <Picker selectedValue={form.blood_group}
        onValueChange={v => setForm({ ...form, blood_group: v })}
        style={styles.input}>
        <Picker.Item label="Select Blood Group" value="" />
        {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(bg => (
          <Picker.Item key={bg} label={bg} value={bg} />
        ))}
      </Picker>

      {/* DOB & Join Date in icon cards */}
      <View style={styles.row}>
        <DateCard icon="calendar" label="DOB" value={form.dob}
          onChange={v => setForm({ ...form, dob: v })} />
        <DateCard icon="calendar-outline" label="Join Date" value={form.join_date}
          onChange={v => setForm({ ...form, join_date: v })} />
      </View>

      {/* Locations in same row */}
      <View style={styles.row}>
        <TextInput style={[styles.input, styles.flex1]} placeholder="Permanent Location"
          value={form.permanent_location}
          onChangeText={v => setForm({ ...form, permanent_location: v })} />
        <TextInput style={[styles.input, styles.flex1]} placeholder="Current Location"
          value={form.current_location}
          onChangeText={v => setForm({ ...form, current_location: v })} />
      </View>

      {/* WhatsApp & Mobile same row */}
      <View style={styles.row}>
        <TextInput style={[styles.input, styles.flex1]} placeholder="WhatsApp"
          value={form.telephone} keyboardType="phone-pad"
          onChangeText={v => setForm({ ...form, telephone: v })} />
        <TextInput style={[styles.input, styles.flex1]} placeholder="Mobile"
          value={form.mobile} keyboardType="phone-pad"
          onChangeText={v => setForm({ ...form, mobile: v })} />
      </View>

      {/* Password & Confirm Password same row */}
      <View style={styles.row}>
        <TextInput style={[styles.input, styles.flex1]} placeholder="Password" secureTextEntry
          value={form.password}
          onChangeText={v => setForm({ ...form, password: v })} />
        <TextInput style={[styles.input, styles.flex1]} placeholder="Confirm Password" secureTextEntry
          value={form.confirm_password}
          onChangeText={v => setForm({ ...form, confirm_password: v })} />
      </View>

      <TextInput style={styles.input} placeholder="Designation"
        value={form.designation}
        onChangeText={v => setForm({ ...form, designation: v })} />

 

 <View style={commonStyles.statusRow}>
  {/* Active Button */}
  <TouchableOpacity
    style={[
      commonStyles.statusBtn,
      form.status === 'Active' && commonStyles.statusBtnActive
    ]}
    onPress={() => setForm({ ...form, status: 'Active' })}
  >
    <Text
      style={[
        commonStyles.statusText,
        form.status === 'Active' && commonStyles.statusTextActive
      ]}
    >
      Active
    </Text>
  </TouchableOpacity>

  {/* Inactive Button */}
  <TouchableOpacity
    style={[
      commonStyles.statusBtn,
      form.status === 'Inactive' && commonStyles.statusBtnInactive
    ]}
    onPress={() => setForm({ ...form, status: 'Inactive' })}
  >
    <Text
      style={[
        commonStyles.statusText,
        form.status === 'Inactive' && commonStyles.statusTextInactive
      ]}
    >
      Inactive
    </Text>
  </TouchableOpacity>
</View>


      {/* File cards in 2 rows */}
      <View style={styles.row}>
        <FileCard label="Photo" icon="person" file={photo} onPick={() => pickFile(setPhoto)} />
        <FileCard label="Aadhaar" icon="card" file={aadhaar} onPick={() => pickFile(setAadhaar)} />
      </View>
      <View style={styles.row}>
        <FileCard label="PAN" icon="id-card" file={pan} onPick={() => pickFile(setPan)} />
        <FileCard label="Resume" icon="document-text" file={resume} onPick={() => pickFile(setResume)} />
      </View>

      <View style={{ marginTop: 20 }}>
        <Button title="Add Client" color={COLORS.primary} onPress={submit} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 6
  },
  flex1: { flex: 1 },
  row: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12
  },
  fileCard: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginBottom: 10
  },
  fileCardLabel: {
    color: COLORS.secondary,
    fontWeight: "bold",
    marginTop: 4
  },
  fileName: {
    color: "#fff",
    fontSize: 12,
    marginTop: 4,
    textAlign: "center"
  },
  dateCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 8,
    padding: 8,
    backgroundColor: COLORS.secondary
  },
  dateText: {
    marginLeft: 8,
    color: COLORS.primary,
    fontWeight: "bold"
  },
   statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  statusBtn: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 8,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: commonColors.primary,
    alignItems: 'center',
    backgroundColor: commonColors.white,
  },
  statusBtnActive: {
    backgroundColor: commonColors.primary,
  },
  statusBtnInactive: {
    backgroundColor: commonColors.secondary,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: commonColors.primary,
  },
  statusTextActive: {
    color: commonColors.white,
  },
  statusTextInactive: {
    color: commonColors.primary,
  },
});
