import React from 'react';
import { Platform, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';

const PDFViewer = ({ url }) => {
  if (!url) return null;

  // Android & iOS
  if (Platform.OS !== 'web') {
    return (
      <WebView
        source={{ uri: url }}
        style={{ flex: 1 }}
        startInLoadingState
        renderLoading={() => (
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <ActivityIndicator size="large" />
          </View>
        )}
      />
    );
  }

  // Web
  return (
    <iframe
      src={url}
      style={{ width: '100%', height: '100vh', border: 'none' }}
      title="PDF"
    />
  );
};

export default PDFViewer;
