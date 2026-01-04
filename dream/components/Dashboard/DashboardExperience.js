import React from "react";
import { View, Text, StyleSheet } from "react-native";
import AnimatedLottie from "../AnimatedLottie";

export default function DashboardExperience() {
  return (
    <View style={styles.card}>

      {/* Left – Animation + Title */}
      <View style={styles.leftSection}>
        <AnimatedLottie
          sourceJson={require("../../assets/animations/ExperienceAnimation.json")}
          width={120}
          height={120}
          loop={true}
        />

        <Text style={styles.leftTitle}>Experience</Text>
        <Text style={styles.leftSubText}>Industry Excellence</Text>
      </View>

      {/* Right – Years Badge */}
      <View style={styles.rightSection}>
        <View style={styles.badgeContainer}>
          <Text style={styles.badgeNumber}>9</Text>
          <Text style={styles.badgeLabel}>Years</Text>
        </View>

        <Text style={styles.desc}>Trusted construction expertise</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 22,

    // Premium shadow
    shadowColor: "rgba(0,0,0,0.2)",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 6,
 
  },

  /* Left Section */
  leftSection: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
  },

  leftTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#3D1E00",
    marginTop: 10,
  },

  leftSubText: {
    fontSize: 13,
    color: "#756E63",
    marginTop: 4,
  },

  /* Right Section*/
  rightSection: {
    flex: 1,
    justifyContent: "center",
    paddingLeft: 14,
  },

  badgeContainer: {
    backgroundColor: "#F2C94C",
    paddingVertical: 26,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#C7A205",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 5,
  },

  badgeNumber: {
    fontSize: 64,
    fontWeight: "900",
    color: "#3D1E00",
    marginBottom: -5,
  },

  badgeLabel: {
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
    color: "#3D1E00",
  },

  desc: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "600",
    color: "#4A4A4A",
  },
});
