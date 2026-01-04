import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Platform,
  Modal,
} from 'react-native';
import { API_URL } from '../config';
import styles from '../styles/commonStyles';

const StagesTab = ({ stages, navigation, projectId }) => {
  const [visible, setVisible] = useState(false);
  const [imageUri, setImageUri] = useState(null);

  return (
    <View style={{ padding: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
        <Text style={[styles.sectionTitle, { marginBottom: 0 }]}>
          Project Stages
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('AddStage', { projectId })}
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

      <View style={styles.tableRowHeader}>
        {['Stage', 'Image', 'Date', 'Notes'].map((h, i) => (
          <Text
            key={i}
            style={[styles.tableHeader, { flex: i === 1 ? 1.2 : 1 }]}
          >
            {h}
          </Text>
        ))}
      </View>

      {stages.map((stage, i) => {
        const uri = `${API_URL}${stage.stage_pic}`;

        return (
          <View key={i} style={styles.tableRow}>
            <Text style={styles.tableCell}>{stage.stage_name}</Text>

            <View style={[styles.tableCell, { flex: 1.2 }]}>
              {stage.stage_pic ? (
                Platform.OS === 'web' ? (
                  <a href={uri} target="_blank" rel="noopener noreferrer">
                    <Image
                      source={{ uri }}
                      style={{ width: 60, height: 60, borderRadius: 6 }}
                    />
                  </a>
                ) : (
                  <TouchableOpacity
                    onPress={() => {
                      setImageUri(uri);
                      setVisible(true);
                    }}
                  >
                    <Image
                      source={{ uri }}
                      style={{ width: 60, height: 60, borderRadius: 6 }}
                    />
                  </TouchableOpacity>
                )
              ) : (
                <Text style={{ fontStyle: 'italic', color: '#aaa' }}>
                  No Image
                </Text>
              )}
            </View>

            <Text style={styles.tableCell}>{stage.stage_date}</Text>
            <Text style={styles.tableCell} numberOfLines={2}>
              {stage.notes}
            </Text>
          </View>
        );
      })}

      {/* FULLSCREEN IMAGE MODAL */}
      {Platform.OS !== 'web' && (
        <Modal visible={visible} transparent onRequestClose={() => setVisible(false)}>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: '#000',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={() => setVisible(false)}
          >
            {imageUri && (
              <Image
                source={{ uri: imageUri }}
                style={{ width: '100%', height: '100%' }}
                resizeMode="contain"
              />
            )}
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  );
};

export default StagesTab;
