// -------------------- EditEmployee.js --------------------
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
  Platform
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as DocumentPicker from "expo-document-picker";
import { API_URL } from "../config";

function DateField({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  if (Platform.OS === "web") {
    return (
      <TextInput
        placeholder={label}
        style={styles.input}
        value={value}
        onChangeText={onChange}
        type="date"
      />
    );
  }
  return (
    <>
      <Button
        title={`${label}: ${value || "Pick"}`}
        onPress={() => setOpen(true)}
      />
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

export default function EditEmployee({ route, navigation }) {
  const { employeeId } = route.params;
  const [loading, setLoading] = useState(true);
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
    account_type: "Employee",
    status: "Active",
    join_date: ""
  });

  const [photo, setPhoto] = useState(null);
  const [aadhaar, setAadhaar] = useState(null);
  const [pan, setPan] = useState(null);
  const [resume, setResume] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/GetEmployee.php?id=${employeeId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.employee) {
          const emp = data.employee;
          setForm({
            ...form,
            ...emp,
            password: "",
            confirm_password: ""
          });
        } else {
          Alert.alert("Error", data.message || "Unable to load data");
          navigation.goBack();
        }
        setLoading(false);
      })
      .catch((e) => {
        Alert.alert("Error", "Failed to load employee edit");
        setLoading(false);
        navigation.goBack();
      });
  }, []);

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

    if (form.password && form.password !== form.confirm_password) {
      Alert.alert("Validation", "Passwords do not match");
      return;
    }

    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, v));
    body.append("id", employeeId);

    if (photo?.uri) {
      body.append("photoUpload", {
        uri: photo.uri,
        name: photo.name,
        type: photo.mimeType
      });
    }
    if (aadhaar?.uri) {
      body.append("aadhaar", {
        uri: aadhaar.uri,
        name: aadhaar.name,
        type: aadhaar.mimeType
      });
    }
    if (pan?.uri) {
      body.append("pan", {
        uri: pan.uri,
        name: pan.name,
        type: pan.mimeType
      });
    }
    if (resume?.uri) {
      body.append("resume", {
        uri: resume.uri,
        name: resume.name,
        type: resume.mimeType
      });
    }

    try {
      const r = await fetch(`${API_URL}/EmployeeUpdate.php`, {
        method: "POST",
        body
      });
      const j = await r.json();
      if (j.success) {
        Alert.alert("Updated", j.message || "Employee updated");
        navigation.goBack();
      } else {
        Alert.alert("Error", j.message || "Update failed");
      }
    } catch (e) {
      console.log(e);
      Alert.alert("Network error");
    }
  };

  if (loading) return <Text style={{ padding: 20 }}>Loading employee data...</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Edit Employee</Text>

      <TextInput style={styles.input} placeholder="Name"
        value={form.name}
        onChangeText={v => setForm({ ...form, name: v })} />
      <TextInput style={styles.input} placeholder="Email"
        value={form.email} keyboardType="email-address"
        onChangeText={v => setForm({ ...form, email: v })} />
      <Picker selectedValue={form.gender}
        onValueChange={v => setForm({ ...form, gender: v })}>
        <Picker.Item label="Male" value="Male" />
        <Picker.Item label="Female" value="Female" />
        <Picker.Item label="Other" value="Other" />
      </Picker>

      <DateField label="Date of Birth" value={form.dob}
        onChange={v => setForm({ ...form, dob: v })} />
      <DateField label="Join Date" value={form.join_date}
        onChange={v => setForm({ ...form, join_date: v })} />

      <TextInput style={styles.input} placeholder="ID Card No"
        value={form.id_card_no}
        onChangeText={v => setForm({ ...form, id_card_no: v })} />
      <TextInput style={styles.input} placeholder="Blood Group"
        value={form.blood_group}
        onChangeText={v => setForm({ ...form, blood_group: v })} />
      <TextInput style={styles.input} placeholder="Bank Account No"
        value={form.bank_ac_no}
        onChangeText={v => setForm({ ...form, bank_ac_no: v })} />
      <TextInput style={styles.input} placeholder="IFSC"
        value={form.ifsc}
        onChangeText={v => setForm({ ...form, ifsc: v })} />
      <TextInput style={styles.input} placeholder="Permanent Location"
        value={form.permanent_location}
        onChangeText={v => setForm({ ...form, permanent_location: v })} />
      <TextInput style={styles.input} placeholder="Current Location"
        value={form.current_location}
        onChangeText={v => setForm({ ...form, current_location: v })} />
      <TextInput style={styles.input} placeholder="WhatsApp"
        value={form.telephone}
        onChangeText={v => setForm({ ...form, telephone: v })} />
      <TextInput style={styles.input} placeholder="Mobile"
        value={form.mobile}
        onChangeText={v => setForm({ ...form, mobile: v })} />
      <TextInput style={styles.input} placeholder="New Password (optional)" secureTextEntry
        value={form.password}
        onChangeText={v => setForm({ ...form, password: v })} />
      <TextInput style={styles.input} placeholder="Confirm Password" secureTextEntry
        value={form.confirm_password}
        onChangeText={v => setForm({ ...form, confirm_password: v })} />
      <TextInput style={styles.input} placeholder="Designation"
        value={form.designation}
        onChangeText={v => setForm({ ...form, designation: v })} />
      <Picker selectedValue={form.status}
        onValueChange={v => setForm({ ...form, status: v })}>
        <Picker.Item label="Active" value="Active" />
        <Picker.Item label="Inactive" value="Inactive" />
      </Picker>

      <Button title="Pick New Photo" onPress={() => pickFile(setPhoto)} />
      <Button title="Pick New Aadhaar" onPress={() => pickFile(setAadhaar)} />
      <Button title="Pick New PAN" onPress={() => pickFile(setPan)} />
      <Button title="Pick New Resume" onPress={() => pickFile(setResume)} />

      <View style={{ marginTop: 20 }}>
        <Button title="Update Employee" onPress={submit} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1, borderColor: "#aaa",
    padding: 8, marginBottom: 10
  }
});
