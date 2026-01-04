import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
  TouchableOpacity,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as DocumentPicker from "expo-document-picker";
import { API_URL } from "../config";
import { MaterialIcons } from "@expo/vector-icons";
import { Calendar } from "lucide-react-native"; // or any icon lib


function DateField({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  const iconColor = value ? "#2a9d8f" : "#555"; // teal when selected, gray when empty

  const handlePress = () => {
    if (Platform.OS === "web") return;
    setOpen(true);
  };

  if (Platform.OS === "web") {
    return (
      <View style={styles.dateCard}>
        <Calendar size={20} color={iconColor} />
        <TextInput
          style={{ flex: 1, marginLeft: 8 }}
          placeholder={label}
          type="date"
          value={value}
          onChangeText={onChange}
        />
      </View>
    );
  }

  return (
    <>
      <TouchableOpacity style={styles.dateCard} onPress={handlePress}>
        <Calendar size={20} color={iconColor} />
        <View style={{ marginLeft: 8 }}>
          <Text style={styles.label}>{label}</Text>
          <Text style={[styles.value, { color: value ? "#000" : "#888" }]}>
            {value || "Select date"}
          </Text>
        </View>
      </TouchableOpacity>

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
    </>
  );
}



export default function AddEmployee({ navigation }) {
  // State
const [accountTypes, setAccountTypes] = useState([]);
const [designations, setDesignations] = useState([]);

const today = new Date().toISOString().substring(0, 10);

const [form, setForm] = useState({
  name: "",
  email: "",
  gender: "Male",
  dob: "",
  join_date: today,
  id_card_no: "",
  blood_group: "",
  bank_ac_no: "",
  ifsc: "",
  permanent_location: "",
  current_location: "",
  telephone: "",
  mobile: "",
  password: "",
  confirm_password: "",
  account_type: "",
  designation: "",
  status: "Active",
});

const [photo, setPhoto] = useState(null);
const [aadhaar, setAadhaar] = useState(null);
const [pan, setPan] = useState(null);
const [resume, setResume] = useState(null);

// Fetch account types & designations
useEffect(() => {
  fetch(`${API_URL}/GetAccountData.php`)
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        setAccountTypes(data.account_types);
        setDesignations(data.designations);
      }
    })
    .catch(console.error);
}, []);

// File picker
const pickFile = async (setter) => {
  try {
    const res = await DocumentPicker.getDocumentAsync({
      type: ["image/*", "application/pdf"],
    });
    if (res.type !== "cancel") {
      const asset = res.assets ? res.assets[0] : res;
      setter({
        uri: asset.uri,
        name: asset.name ?? "file",
        mimeType: asset.mimeType ?? "application/octet-stream",
      });
    }
  } catch (err) {
    console.error(err);
    Alert.alert("Picker error");
  }
};

// Submit handler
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

  // ✅ Build form data
  const formData = new FormData();
  Object.entries(form).forEach(([k, v]) => formData.append(k, v));

  formData.append("photoUpload", {
    uri: photo.uri,
    name: photo.name,
    type: photo.mimeType,
  });
  formData.append("aadhaar", {
    uri: aadhaar.uri,
    name: aadhaar.name,
    type: aadhaar.mimeType,
  });
  formData.append("pan", {
    uri: pan.uri,
    name: pan.name,
    type: pan.mimeType,
  });
  formData.append("resume", {
    uri: resume.uri,
    name: resume.name,
    type: resume.mimeType,
  });

  try {
    const response = await fetch(`${API_URL}/EmployeeSave.php`, {
      method: "POST",
      body: formData, // ✅ fixed variable name
    });

    const text = await response.text();
    console.log("Raw Server Response:", text);

    let json;
    try {
      json = JSON.parse(text);
    } catch (err) {
      Alert.alert("Server Error", "Invalid JSON response:\n" + text);
      return;
    }

    if (json.success) {
      Alert.alert("Success", json.message || "Employee added successfully!");
      navigation.goBack();
    } else {
      Alert.alert(
        "Error",
        Array.isArray(json.errors) && json.errors.length
          ? json.errors.join("\n")
          : json.message || "Failed"
      );
    }
  } catch (e) {
    console.error("Network Error:", e);
    Alert.alert("Network Error", e.message);
  }
};



  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Name */}
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={form.name}
        onChangeText={(v) => setForm({ ...form, name: v })}
      />

      {/* Email */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={form.email}
        keyboardType="email-address"
        onChangeText={(v) => setForm({ ...form, email: v })}
      />

      {/* Gender Radio */}
      <View style={{ flexDirection: "row", marginVertical: 10 }}>
        {["Male", "Female", "Other"].map((g) => (
          <TouchableOpacity
            key={g}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginRight: 20,
            }}
            onPress={() => setForm({ ...form, gender: g })}
          >
            <View style={styles.radioOuter}>
              {form.gender === g && <View style={styles.radioInner} />}
            </View>
            <Text>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Dates */}
      <View style={styles.dateRow}>
  <DateField
    label="Date of Birth"
    value={form.dob}
    onChange={(v) => setForm({ ...form, dob: v })}
  />
  <DateField
    label="Join Date"
    value={form.join_date}
    onChange={(v) => setForm({ ...form, join_date: v })}
  />
</View>


      {/* Text Inputs */}
      
      <TextInput
  style={[styles.input, { marginVertical: 10 }]}
  placeholder="ID Card No"
  value={form.id_card_no}
  onChangeText={(v) => setForm({ ...form, id_card_no: v })}
/>

     <View style={styles.pickerContainer}>
  <Picker
    selectedValue={form.blood_group}
    onValueChange={(v) => setForm({ ...form, blood_group: v })}
    style={styles.picker}
    dropdownIconColor="#2d2d85"
  >
    <Picker.Item label="Select Blood Group" value="" />
    <Picker.Item label="A+" value="A+" />
    <Picker.Item label="A-" value="A-" />
    <Picker.Item label="B+" value="B+" />
    <Picker.Item label="B-" value="B-" />
    <Picker.Item label="O+" value="O+" />
    <Picker.Item label="O-" value="O-" />
    <Picker.Item label="AB+" value="AB+" />
    <Picker.Item label="AB-" value="AB-" />
  </Picker>
</View>


      <TextInput
        style={styles.input}
        placeholder="Bank Account No"
        value={form.bank_ac_no}
        onChangeText={(v) => setForm({ ...form, bank_ac_no: v })}
      />
      <TextInput
        style={styles.input}
        placeholder="IFSC"
        value={form.ifsc}
        onChangeText={(v) => setForm({ ...form, ifsc: v })}
      />
      <TextInput
        style={styles.input}
        placeholder="Permanent Location"
        value={form.permanent_location}
        onChangeText={(v) => setForm({ ...form, permanent_location: v })}
      />
      <TextInput
        style={styles.input}
        placeholder="Current Location"
        value={form.current_location}
        onChangeText={(v) => setForm({ ...form, current_location: v })}
      />
      <TextInput
        style={styles.input}
        placeholder="WhatsApp"
        value={form.telephone}
        keyboardType="phone-pad"
        onChangeText={(v) => setForm({ ...form, telephone: v })}
      />
      <TextInput
        style={styles.input}
        placeholder="Mobile"
        value={form.mobile}
        keyboardType="phone-pad"
        onChangeText={(v) => setForm({ ...form, mobile: v })}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={form.password}
        onChangeText={(v) => setForm({ ...form, password: v })}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        secureTextEntry
        value={form.confirm_password}
        onChangeText={(v) => setForm({ ...form, confirm_password: v })}
      />

      {/* Account Type & Designation Pickers */}
      <Picker
        selectedValue={form.account_type}
        onValueChange={(value) =>
          setForm({ ...form, account_type: value, designation: "" })
        }
      >
        <Picker.Item label="Select Account Type" value="" />
        {accountTypes.map((type) => (
          <Picker.Item key={type.id} label={type.type_name} value={type.id} />
        ))}
      </Picker>

      <Picker
        selectedValue={form.designation}
        onValueChange={(value) => setForm({ ...form, designation: value })}
        enabled={!!form.account_type}
      >
        <Picker.Item label="Select Designation" value="" />
        {designations
          .filter((d) => d.account_type_id === form.account_type)
          .map((des) => (
            <Picker.Item
              key={des.id}
              label={des.designation_name}
              value={des.id}
            />
          ))}
      </Picker>

      {/* Status Radio */}
      <View style={{ flexDirection: "row", marginVertical: 10 }}>
        {["Active", "Inactive"].map((status) => (
          <TouchableOpacity
            key={status}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginRight: 20,
            }}
            onPress={() => setForm({ ...form, status })}
          >
            <View style={styles.radioOuter}>
              {form.status === status && <View style={styles.radioInner} />}
            </View>
            <Text>{status}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* File Picker Cards */}
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        {[
          { key: "photo", label: "Photo", icon: "person", setter: setPhoto, value: photo },
          { key: "aadhaar", label: "Aadhaar", icon: "credit-card", setter: setAadhaar, value: aadhaar },
          { key: "pan", label: "PAN", icon: "badge", setter: setPan, value: pan },
          { key: "resume", label: "Resume", icon: "description", setter: setResume, value: resume },
        ].map((item) => {
          const selected = !!item.value?.uri;
          return (
            <TouchableOpacity
              key={item.key}
              onPress={() => pickFile(item.setter)}
              style={{
                width: "48%",
                backgroundColor: selected ? "#d1f7d6" : "#f2f2f2",
                padding: 15,
                borderRadius: 10,
                marginBottom: 12,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: selected ? 2 : 1,
                borderColor: selected ? "#28a745" : "#ccc",
              }}
            >
              <MaterialIcons
                name={item.icon}
                size={32}
                color={selected ? "#28a745" : "#555"}
              />
              <Text style={{ marginTop: 8, fontWeight: "bold", color: "#333" }}>
                {item.label}
              </Text>
              {selected && (
                <Text
                  style={{
                    fontSize: 12,
                    marginTop: 4,
                    textAlign: "center",
                    color: "#555",
                  }}
                  numberOfLines={1}
                >
                  {item.value?.name}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Submit Button */}
      <View style={{ marginTop: 20 }}>
        <Button title="Add Employee" onPress={submit} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },

  // General Input Field
  input: {
    height: 45,
    borderColor: '#f8cb55',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    marginVertical: 10,
    backgroundColor: '#fff',
    color: '#333',
  },

  // Row for two-column layout
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },

  // Card for date fields
  dateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f8cb55',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
    width: '48%',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    // Elevation for Android
    elevation: 2,
  },

  label: {
    fontSize: 12,
    color: '#666',
  },

  value: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },

  // Picker wrapper
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#f8cb55',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  picker: {
    height: 50,
    width: '100%',
    color: '#333', // text color
  },

  // Radio Button Styles
  radioOuter: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#f8cb55',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  radioInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#f8cb55',
  },
});

