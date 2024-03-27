import {useState} from 'react';
import {View} from 'react-native';
import DropDown from 'react-native-paper-dropdown';
import {PaperProvider} from 'react-native-paper';

const DropDownPrimary = ({label, list, value, onSelectValue}) => {
  const [showDropDown, setShowDropDown] = useState(false);

  return (
    <PaperProvider>
      <DropDown
        label={label}
        mode={'outlined'}
        dropDownStyle={{
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 999,
        }}
        visible={showDropDown}
        showDropDown={() => setShowDropDown(true)}
        onDismiss={() => setShowDropDown(false)}
        value={value}
        setValue={onSelectValue}
        list={list}
      />
    </PaperProvider>
  );
};

export default DropDownPrimary;

// const Test2 = () => {
//   const [showDropDown, setShowDropDown] = useState(false);
//   const [gender, setGender] = useState('');

// const genderList = [
//   {
//     label: 'Male',
//     value: 'male',
//   },
//   {
//     label: 'Female',
//     value: 'female',
//   },
//   {
//     label: 'Others',
//     value: 'others',
//   },
// ];

//   return (
//     <PaperProvider>
//       <DropDown
//         label={'Gender'}
//         mode={'outlined'}
//         dropDownStyle={{backgroundColor: 'red', position: 'absolute', top: 0}}
//         visible={showDropDown}
//         showDropDown={() => setShowDropDown(true)}
//         onDismiss={() => setShowDropDown(false)}
//         value={gender}
//         setValue={setGender}
//         list={genderList}
//       />
//     </PaperProvider>
//   );
// };
// const Test = () => {
//   const [visible, setVisible] = useState(false);

//   const openMenu = () => setVisible(true);

//   const closeMenu = () => setVisible(false);

//   return (
//     <PaperProvider>
//       <Menu
//         visible={visible}
//         onDismiss={closeMenu}
//         contentStyle={{backgroundColor: 'green'}}
//         style={{position: 'absolute', top: 100}}
//         anchorPosition="top"
//         anchor={
//           <TouchableOpacity onPress={openMenu}>
//             <Text>Show menu</Text>
//           </TouchableOpacity>
//         }>
//         <Menu.Item onPress={() => {}} title="Item 1" />
//         <Menu.Item onPress={() => {}} title="Item 2" />
//         <Divider />
//         <Menu.Item onPress={() => {}} title="Item 3" />
//       </Menu>
//     </PaperProvider>
//   );
// };
