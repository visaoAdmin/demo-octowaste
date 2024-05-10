import {Chip} from 'react-native-paper';
import {
  COLOR_TERTIARY_LIGHT,
  COLOR_PRIMARY,
} from '../../styles/style-constants';

const FilterChip = ({selected, label, value, onClick}) => {
  return (
    <Chip
      mode="outlined"
      selected={selected}
      className={`h-8 mx-1 justify-center items-center rounded-lg   ${
        selected ? 'bg-backgroundprimary ' : 'bg-white'
      }`}
      showSelectedOverlay={true}
      selectedColor={selected ? COLOR_PRIMARY : COLOR_TERTIARY_LIGHT}
      onPress={() => onClick(value)}
      showSelectedCheck={false}
      textStyle={{marginTop: 5}}>
      {label}
    </Chip>
  );
};

export default FilterChip;
