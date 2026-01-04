import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { styles } from '../../styles/dashboardStyles';

const StatsRow = ({ rows, flippedCards, onFlip }) => (
  <>
    {rows.map((row, i) => (
      <View key={i} style={styles.row}>
        {row.map((item) => (
          <TouchableOpacity key={item.id} onPress={() => onFlip(item.id)}>
            <Animatable.View animation="flipInY" duration={600} style={styles.card}>
              <View style={styles.iconValueRow}>
                <MaterialCommunityIcons
                  name={item.icon}
                  size={24}
                  color="#3d1e00"
                  style={styles.cardIconInline}
                />
                <Text style={styles.valueGold}>{item.value}</Text>
              </View>
              <Text style={styles.labelBrown}>{item.title}</Text>
            </Animatable.View>
          </TouchableOpacity>
        ))}
      </View>
    ))}
  </>
);

export default StatsRow;
