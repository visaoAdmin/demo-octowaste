import {useState} from 'react';
import {TouchableOpacity,Text} from  'react-native'
import {PaperProvider,Menu} from 'react-native-paper';
import map from 'lodash/map'
import get from 'lodash/get'


const MenuPrimary=({label,menuItems,onSelectValue})=>{
    const [showMenu, setShowMenu] = useState(false)
    const toggleMenu=()=>{
      setShowMenu(!showMenu)
    }
    return(
        // <PaperProvider>
      <Menu
          visible={showMenu}
          onDismiss={toggleMenu}
          contentStyle={{backgroundColor: 'green', zIndex:100}}
          style={{ top: 100}}
          anchorPosition="top"
          anchor={
            <TouchableOpacity onPress={toggleMenu}>
              {label}
              {/* <Text>sdd</Text> */}
            </TouchableOpacity>
          }>
            {map(menuItems,menuItem=>
                <Menu.Item onPress={() =>onSelectValue(get(menuItem,'value')) } title={get(menuItem,'label')} />
              )}
          
        </Menu>
        //  </PaperProvider>
    )
  }

  export default MenuPrimary