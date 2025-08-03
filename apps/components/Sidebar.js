import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { StyleSheet, Text, View } from 'react-native';

const Sidebar = (props) => {
  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.header}>
        <Text style={styles.title}>GEXAUZ </Text>
      </View>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
header: {
  padding: 20,   
},

  title: {
    color: '#2d2d85',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Sidebar;
