import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { API_URL } from "../config";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const navigation = useNavigation();

  useEffect(() => {
    const init = async () => {
      // ✅ Try to get values
      let u = await AsyncStorage.getItem("user_id");
      let a = await AsyncStorage.getItem("account_type_id");
      let d = await AsyncStorage.getItem("designation_id");

      
      console.log("Using:", { u, a, d });

      loadProjects(u, a, d);
    };

    init();
  }, []);

  const loadProjects = async (user_id, account_type_id, designation_id) => {
    try {
      const formData = new FormData();
      formData.append("user_id", user_id);
      formData.append("account_type_id", account_type_id);
      formData.append("designation_id", designation_id || "0");

      const response = await fetch(`${API_URL}projects.php`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log("API Response:", data);

      if (Array.isArray(data.projects)) {
        setProjects(data.projects);
      } else {
        setProjects([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }

    setIsLoading(false);
  };

  const renderProject = ({ item, index }) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("ProjectDetails", { projectId: item.project_id })
      }
    >
      <View style={styles.row}>
        <Text style={styles.snCell}>{index + 1}</Text>

        <View style={styles.projectInfo}>
          <Text style={styles.projectName}>{item.project_name}</Text>
          <Text style={styles.locationText}>{item.project_location}</Text>
        </View>

        <Text style={styles.statusCell}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" color="#ffe358" />
      ) : projects.length > 0 ? (
        <FlatList
          data={projects}
          keyExtractor={(item) => item.project_id.toString()}
          renderItem={renderProject}
        />
      ) : (
        <Text style={styles.noProjects}>No projects found.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff7e0" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomColor: "#ffe358",
    borderBottomWidth: 1,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 6,
    paddingHorizontal: 8,
    elevation: 1,
  },
  snCell: { width: 30, fontSize: 12, color: "#3d1e00", fontWeight: "bold" },
  projectInfo: { flex: 1, paddingHorizontal: 6 },
  projectName: { fontSize: 14, color: "#3d1e00", fontWeight: "600" },
  locationText: { fontSize: 11, color: "#7a5b43", marginTop: 2 },
  statusCell: {
    width: 90,
    fontSize: 12,
    textAlign: "center",
    color: "#ffe358",
    fontWeight: "bold",
    backgroundColor: "#3d1e00",
    paddingVertical: 4,
    borderRadius: 6,
  },
  noProjects: { textAlign: "center", marginTop: 20, color: "#999" },
});

export default Projects;
