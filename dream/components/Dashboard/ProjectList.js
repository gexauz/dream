import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnimatedLottie from '../AnimatedLottie';
import * as Animatable from 'react-native-animatable';
import { commonColors } from '../../styles/commonStyles';

const ProjectList = ({ projects }) => (
  <View>
    <Text style={styles.subHeading}>Today Working Projects</Text>

    {projects.length === 0 ? (
      <Text style={styles.noProjects}>No projects today</Text>
    ) : (
      projects.map((proj, idx) => (
        <Animatable.View
          key={idx}
          animation="fadeInUp"
          delay={500 + idx * 120}
          style={styles.projectCard}
        >
          {/* Left Animation Icon */}
          <View style={styles.iconBox}>
            <AnimatedLottie
              sourceJson={require("../../assets/animations/HouseApartment.json")}
              width={45}
              height={65}
              loop={true}
            />
          </View>

          {/* Right Info */}
          <View style={styles.projectInfo}>
            <Text style={styles.projectTitle} numberOfLines={1}>
              {proj.project_name}
            </Text>

            <Text style={styles.projectLocation} numberOfLines={1}>
              {proj.project_location}
            </Text>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{proj.status || 'Ongoing'}</Text>
            </View>
          </View>
        </Animatable.View>
      ))
    )}
  </View>
);

export default ProjectList;

const styles = StyleSheet.create({

  subHeading: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    color: commonColors.primary,
  },

  noProjects: {
    textAlign: 'center',
    paddingVertical: 20,
    fontSize: 16,
    fontWeight: '600',
    color: commonColors.textLight,
  },

  projectCard: {
    flexDirection: 'row',
    backgroundColor: commonColors.white,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f0e6d0',

    shadowColor: commonColors.shadow,
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,

    alignItems: 'center',

    height: 105,    // << Ensures same height for all cards
    minHeight: 105,
  },

  iconBox: {
    width: 85,
    height: 85,
    borderRadius: 14,
    backgroundColor: commonColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,

    shadowColor: commonColors.shadow,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 5,
  },

  projectInfo: {
    flex: 1,
    justifyContent: 'center',  // Text perfectly centered vertically
  },

  projectTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: commonColors.primary,
    marginBottom: 2,
  },

  projectLocation: {
    fontSize: 13,
    color: commonColors.textLight,
    marginBottom: 6,
  },

  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: commonColors.secondary,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: commonColors.primary,
  },
});
