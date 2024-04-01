import {Chip } from 'react-native-paper';
import {COLOR_TERTIARY_LIGHT} from '../../styles/style-constants';


const FilterChip = ({selected, label, value, onClick}) => {
    return (
      <Chip
        mode="outlined"
        selected={selected}
        className="h-8 mx-1 justify-center items-center rounded-lg "
        showSelectedOverlay={true}
        selectedColor={COLOR_TERTIARY_LIGHT}
        rippleColor="green"
        onPress={() => onClick(value)}
        showSelectedCheck={false}>
        {label}
      </Chip>
    );
  };

export default FilterChip