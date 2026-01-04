import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { API_URL } from "../config";
import { Picker } from "@react-native-picker/picker";

export default function AddProjectFileGroup() {
  const [designations, setDesignations] = useState([]);
  const [fileTypes, setFileTypes] = useState([]);

  const [designationId, setDesignationId] = useState("");
  const [fileTypeId, setFileTypeId] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/getProjectGroupData.php`);
      const json = await response.json();

      setDesignations(json.designations);
      setFileTypes(json.project_file_types);
    } catch (e) {
      console.log(e);
    }
    setLoading(false);
  };

  const saveData = async () => {
    if (!designationId || !fileTypeId) {
      Alert.alert("Error", "Please select both fields");
      return;
    }

    setLoading(true);

    try {
      const form = new FormData();
      form.append("designation_id", designationId);
      form.append("project_file_type_id", fileTypeId);

      const response = await fetch(`${API_URL}/project_files_group.php`, {
        method: "POST",
        body: form,
      });

      const json = await response.json();

      if (json.success) {
        Alert.alert("Success", "Saved successfully!");
        setDesignationId("");
        setFileTypeId("");
      } else {
        Alert.alert("Error", json.message);
      }

    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.label}>Select Designation</Text>
      <View style={styles.pickerBox}>
        <Picker
          selectedValue={designationId}
          onValueChange={(v) => setDesignationId(v)}
        >
          <Picker.Item label="Select Designation" value="" />
          {designations.map((d) => (
            <Picker.Item key={d.id} label={d.designation_name} value={d.id} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Select File Type</Text>
      <View style={styles.pickerBox}>
        <Picker
          selectedValue={fileTypeId}
          onValueChange={(v) => setFileTypeId(v)}
        >
          <Picker.Item label="Select File Type" value="" />
          {fileTypes.map((f) => (
            <Picker.Item key={f.id} label={f.file_type_name} value={f.id} />
          ))}
        </Picker>
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={saveData}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.saveText}>SAVE</Text>
        )}
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 16, fontWeight: "600", marginTop: 15 },
  pickerBox: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    marginTop: 5,
  },
  saveBtn: {
    backgroundColor: "#2d2d85",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
  },
  saveText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
