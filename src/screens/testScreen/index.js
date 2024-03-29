import {View, TouchableOpacity} from 'react-native';
import {Text, } from 'react-native-paper';
import DropDownPrimary from '../../common/dropdownPrimary';
import { Menu, PaperProvider, Divider } from 'react-native-paper';
import IconSvg from '../../../assets/images/logo.svg';
import { useState } from 'react';
import AddressPicker from '../../components/addressPicker'

const TestScreen = () => {
  const items = [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
    { label: 'Option 3', value: 'option3' },
  ];

  const [menu,setMenu] = useState(false)

  const toggleMenu=()=>{
    setMenu(!menu)
  }
  return (
    <View className="flex flex-row bg-red-100 flex-1 justify-center items-center">
      <Text>Hello</Text>

      <IconSvg width={200} height={200} />
      <DropDownPrimary
          list={items}
          label={'select item type'}
          onSelectValue={val =>console.log('onclick value-->',val)}
        />
        {/* <PaperProvider> */}
        <AddressPicker />
      <Menu
        visible={menu}
        onDismiss={toggleMenu}
        contentStyle={{backgroundColor: 'green'}}
        style={{position: 'absolute', top: 100}}
        anchorPosition="top"
        anchor={
          <TouchableOpacity onPress={toggleMenu}>
            <Text>Show menu</Text>
          </TouchableOpacity>
        }>
        <Menu.Item onPress={(val) => {console.log('con ilck',val)}} title="Item 1" />
        <Menu.Item onPress={() => {}} title="Item 2" />
        <Divider />
        <Menu.Item onPress={() => {}} title="Item 3" />
      </Menu>
    {/* </PaperProvider> */}
    </View>
  );
};

export default TestScreen;
