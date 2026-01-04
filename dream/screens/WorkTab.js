import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/commonStyles';

const WorkTab = ({ work_modules, navigation, projectId }) => {
  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date)) return dateString; // fallback if invalid
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }); // e.g., 1 Feb 2020
  };

  return (
    <View style={{ padding: 10 }}>
      {/* Header row */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
        <Text style={[styles.sectionTitle, { marginBottom: 0 }]}>Work Modules</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('AddWorkModule', { projectId })}
          style={{
            backgroundColor: '#3d1e00',
            paddingVertical: 6,
            paddingHorizontal: 12,
            borderRadius: 6,
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {/* Table header */}
      <View style={styles.tableRowHeader}>
        {['Type', 'Description', 'Qty', 'Units', 'Created'].map((h, idx) => (
          <Text key={idx} style={styles.tableHeader}>
            {h}
          </Text>
        ))}
      </View>

      {/* Table rows */}
      {work_modules.map((wm, i) => (
        <View key={i} style={styles.tableRow}>
          <Text style={styles.tableCell}>{wm.typename ?? ''}</Text>
          <Text style={styles.tableCell}>{wm.description ?? ''}</Text>
          <Text style={styles.tableCell}>{wm.quantity != null ? String(wm.quantity) : ''}</Text>
          <Text style={styles.tableCell}>{wm.units ?? ''}</Text>
          <Text style={styles.tableCell}>{formatDate(wm.created_at)}</Text>
        </View>
      ))}
    </View>
  );
};

export default WorkTab;
