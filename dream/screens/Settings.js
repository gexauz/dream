import React, { useState } from 'react';
import { Dimensions } from 'react-native';
import { TabView, TabBar } from 'react-native-tab-view';

import UnitsTab from '../components/UnitsTab';
import CategoriesTab from '../components/CategoriesTab';
import DescriptionsTab from '../components/DescriptionsTab';
import AccountTypesTab from '../components/AccountTypesTab';
import DesignationsTab from '../components/DesignationsTab';


const renderScene = ({ route }) => {
  switch (route.key) {
    case 'units':
      return <UnitsTab />;
    case 'categories':
      return <CategoriesTab />;
    case 'descriptions':
      return <DescriptionsTab />;
    case 'accountTypes':
      return <AccountTypesTab />;
    case 'designations':
      return <DesignationsTab />;
    
    default:
      return null;
  }
};

export default function SettingsScreen() {
  const layout = Dimensions.get('window');
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'units', title: 'Units' },
    { key: 'categories', title: 'Categories' },
    { key: 'descriptions', title: 'Descriptions' },
    { key: 'accountTypes', title: 'Account Types' },
    { key: 'designations', title: 'Designations' },
    
  ]);

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      initialLayout={{ width: layout.width }}
      renderTabBar={props => (
        <TabBar
          {...props}
          scrollEnabled
          indicatorStyle={{ backgroundColor: '#d4af37' }} // golden indicator
          style={{ backgroundColor: '#4e342e' }} // brown background
          labelStyle={{ fontSize: 11, fontWeight: '500', color: '#f5f2ed' }} // light label
        />
      )}
    />
  );
}
