import React, {useState, useEffect} from 'react';
import get from 'lodash/get';
import {TextInput} from 'react-native-paper';
import {TouchableOpacity, SafeAreaView} from 'react-native';
import Modal from 'react-native-modal';
import SearchLocation from './searchLocation';
import {assign} from 'lodash';
import {getGeoCodeFromPlaceId} from '../../utilities/helpers';
import {truncateText} from '../../utilities/helpers';

export const LocationModal = ({
  toggleLocationModal,
  locationModal,
  onSelectLocation,
}) => {
  return (
    <Modal
      isVisible={get(locationModal, 'visible')}
      animationIn="slideInRight"
      animationOut="slideOutRight"
      className="p-0 m-0"
      >
      <SafeAreaView >
        <SearchLocation
          onClose={toggleLocationModal}
          onSuccess={onSelectLocation}
        />
      </SafeAreaView>
    </Modal>
  );
};

const LocationSelector = props => {
  const {edit, placeId} = props;
  const [locationModal, setLocationModal] = useState({
    visible: false,
    text: undefined,
  });
  const {onSuccess} = props;

  const toggleLocationModal = (text = undefined) => {
    setLocationModal({
      visible: !get(locationModal, 'visible'),
      text,
    });
  };

  const onSelectLocation = location => {
    toggleLocationModal(get(location, 'description'));
    onSuccess(location);
  };

  const getDescription = async placeId => {
    const place = await getGeoCodeFromPlaceId(placeId);
    assign(locationModal, {
      text: get(place, 'formatted_address'),
    });
    setLocationModal({...locationModal});
  };

  useEffect(() => {
    if (edit) {
      getDescription(placeId);
    }
  }, []);

  return (
    <>
      <TouchableOpacity onPress={() => toggleLocationModal()} className="mb-2">
        <TextInput
          left={<TextInput.Icon icon="map-marker" color={() => '#313035'} />}
          mode="outlined"
          onPressIn={() => toggleLocationModal()}
          placeholder="Search your address"
          placeholderTextColor={'#313035'}
          value={truncateText(get(locationModal, 'text', ''), 40)}
          disabled
          textColor="black"
          className="bg-backgroundprimary"
        />
      </TouchableOpacity>

      <LocationModal
        toggleLocationModal={toggleLocationModal}
        locationModal={locationModal}
        onSelectLocation={onSelectLocation}
      />
    </>
  );
};

export default LocationSelector;
