import React, {useState} from 'react';
import map from 'lodash/map';
import get from 'lodash/get';
import {View, TouchableOpacity} from 'react-native';
import {Menu, MenuItem} from 'react-native-material-menu';

const MenuPrimary = ({label, menuItems, onSelectValue, isDisabled}) => {
  const [showMenu, setShowMenu] = useState(false);
  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };
  return (
    <View style={{alignItems: 'center', justifyContent: 'center'}}>
      <Menu
        visible={showMenu}
        anchor={
          <TouchableOpacity
            onPress={() => {
              if (!isDisabled) {
                toggleMenu();
              }
            }}>
            {label}
          </TouchableOpacity>
        }
        onRequestClose={toggleMenu}>
        {map(menuItems, menuItem => (
          <MenuItem
            style={{minWidth: 150}}
            onPress={() => {
              onSelectValue(get(menuItem, 'value'));
              toggleMenu();
            }}>
            {get(menuItem, 'label')}
          </MenuItem>
        ))}
      </Menu>
    </View>
  );
};

export default MenuPrimary;
