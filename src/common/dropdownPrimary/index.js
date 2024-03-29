import {useState} from 'react';
import DropDown from 'react-native-paper-dropdown';
import {PaperProvider} from 'react-native-paper';

const DropDownPrimary = ({label, list, value, onSelectValue, disabled=false}) => {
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
        showDropDown={() =>setShowDropDown(true)}
        onDismiss={() => setShowDropDown(false)}
        value={value}
        setValue={onSelectValue}
        list={list}
        inputProps={{
          disabled: disabled,
        }}
      />
    </PaperProvider>
  );
};

export default DropDownPrimary;