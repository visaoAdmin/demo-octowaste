import {useState} from 'react';
import {TouchableOpacity} from 'react-native';
import {PaperProvider, Menu} from 'react-native-paper';
import map from 'lodash/map';
import get from 'lodash/get';

const MenuPrimary = ({label, menuItems, onSelectValue}) => {
  const [showMenu, setShowMenu] = useState(false);
  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };
  return (
    <PaperProvider>
      <Menu
        visible={showMenu}
        onDismiss={toggleMenu}
        style={{
          zIndex: 999,
          position: 'absolute',
          top: 0,
          left: 0,
        }}
        anchorPosition="top"
        anchor={
          <TouchableOpacity onPress={toggleMenu}>{label}</TouchableOpacity>
        }>
        {map(menuItems, menuItem => (
          <Menu.Item
            style={{minWidth: 150}}
            onPress={() => {
              onSelectValue(get(menuItem, 'value'));
              toggleMenu();
            }}
            title={get(menuItem, 'label')}
          />
        ))}
      </Menu>
    </PaperProvider>
  );
};

export default MenuPrimary;
