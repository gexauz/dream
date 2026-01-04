import React, { useState } from 'react';
import { View, Image, TouchableOpacity, Modal, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

const ImageViewer = ({ uri }) => {
  const [visible, setVisible] = useState(false);

  if (!uri) return null;

  // WEB
  if (Platform.OS === 'web') {
    return (
      <a href={uri} target="_blank" rel="noopener noreferrer">
        <Image source={{ uri }} style={{ width: 80, height: 80, borderRadius: 6 }} />
      </a>
    );
  }

  // MOBILE (Expo Safe)
  return (
    <>
      <TouchableOpacity onPress={() => setVisible(true)}>
        <Image source={{ uri }} style={{ width: 80, height: 80, borderRadius: 6 }} />
      </TouchableOpacity>

      <Modal visible={visible} transparent onRequestClose={() => setVisible(false)}>
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: '#000' }}
          onPress={() => setVisible(false)}
        >
          <WebView
            source={{ uri }}
            style={{ flex: 1 }}
            allowsFullscreenVideo
          />
        </TouchableOpacity>
      </Modal>
    </>
  );
};

export default ImageViewer;
