import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AnimatedLottie from '../components/AnimatedLottie';
import * as Animatable from 'react-native-animatable';
import YoutubePlayer from "react-native-youtube-iframe";

const DetailsTab = ({ project }) => {

  const getYouTubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  return (
    <View style={{ padding: 10 }}>

      {/* HEADER — LOTTIE + NAME + LOCATION */}
      <Animatable.View animation="fadeInDown" duration={800} style={styles.headerContainer}>
        <Animatable.View animation="pulse" easing="ease-out" iterationCount="infinite">
          <AnimatedLottie
            sourceJson={require('../assets/animations/Home.json')}
            width={200}
            height={200}
          />
        </Animatable.View>

        <View style={styles.infoContainer}>
          <Animatable.Text animation="fadeInLeft" duration={800} style={styles.projectName}>
            {project.project_name}
          </Animatable.Text>
          <View style={styles.locationRow}>
            <MaterialCommunityIcons name="map-marker" size={14} color="#3d1e00" />
            <Text style={styles.projectLocation}>{project.project_location}</Text>
          </View>
        </View>
      </Animatable.View>

      {/* DETAILS ROW */}
      <View style={styles.detailsContainer}>
        {[
          { label: "Description", value: project.project_description, icon: "file-document-outline" },
          { label: "Start Date", value: project.project_start_date, icon: "calendar-start" },
          { label: "End Date", value: project.project_end_date, icon: "calendar-end" },
          { label: "Manager", value: project.project_manager, icon: "account-tie" },
          { label: "Status", value: project.status, icon: "progress-check" },
          { label: "Created At", value: project.created_at, icon: "calendar-clock" },
          { label: "Notes", value: project.additional_notes, icon: "note-text-outline" },
        ].map((item, idx) => (
          <Animatable.View key={idx} animation="fadeInUp" delay={idx*100} style={styles.detailRow}>
            <MaterialCommunityIcons name={item.icon} size={16} color="#3d1e00" />
            <Text style={styles.detailLabel}>{item.label}:</Text>
            <Text style={styles.detailValue}>{item.value}</Text>
          </Animatable.View>
        ))}
      </View>

      {/* YOUTUBE PLAYER */}
      {project.youtube_link && (
        <Animatable.View animation="fadeInUp" delay={800} style={styles.youtubeContainer}>
          <YoutubePlayer
            height={200}
            play={false}
            videoId={getYouTubeId(project.youtube_link)}
          />
        </Animatable.View>
      )}

    </View>
  );
};

export default DetailsTab;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#fffaf0',
    paddingHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#3d1e00',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  infoContainer: { marginLeft: 10, flex: 1 },
  projectName: { fontSize: 14, fontWeight: '700', color: '#3d1e00' },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  projectLocation: { fontSize: 10, color: '#7a5b43', marginLeft: 4 },

  detailsContainer: { marginTop: 12 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  detailLabel: { fontSize: 12, fontWeight: '600', marginLeft: 4, color: '#3d1e00', width: 90 },
  detailValue: { fontSize: 12, color: '#7a5b43', flex: 1, marginLeft: 4 },

  youtubeContainer: {
    marginTop: 10,
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#3d1e00',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
});
