import React from 'react';
import {TouchableOpacity, View, StyleSheet, ScrollView} from 'react-native';
import get from 'lodash/get';
import Icon from 'react-native-vector-icons/Feather';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import { getGeoCodeFromPlaceId } from '../../utilities/helpers';

const SearchLocation = props => {
  const {onClose, onSuccess} = props;

  const onSearch = async searchObj => {
    const placeId = get(searchObj, 'place_id', '');
    const place = await getGeoCodeFromPlaceId(placeId);
    onSuccess({
      ...place,
      description: get(searchObj, 'description'),
    });
  };

  return (
    <View className="bg-backgroundprimary h-full">
      <GooglePlacesAutocomplete
        currentLocation={true}
        currentLocationLabel="you point"
        fetchDetails={true}
        placeholder="123, parnell street,Sydney"
        renderLeftButton={() => (
          <TouchableOpacity onPress={onClose}>
            <Icon name="arrow-left" size={25} style={styles.backIcon} />
          </TouchableOpacity>
        )}
        enableHighAccuracyLocation
        onPress={(data) => {
          onSearch(data);
        }}
        query={{
          key: 'AIzaSyBkI-06vKH5kXSORRkO_Rn6jFXGIwFMRcw',
          language: 'en',
        }}
        styles={{
          textInputContainer: styles.textInputContainer,
          textInput: styles.textInput,
          predefinedPlacesDescription: styles.predefinedPlacesDescription,
        }}
        // keepResultsAfterBlur={true}
        listViewDisplayed={false}
      />
    </View>
  );
};

export default SearchLocation;

const styles = StyleSheet.create({
  searchbar: {
    backgroundColor: '#F2F4FA',
    height: 55,
    marginBottom: 20,
    borderRadius: 8,
    elevation: 0,
  },
  searchOutline: {
    backgroundColor: '#F2F4FA',
    borderWidth: 0,
    borderRadius: 8,
  },
  locationModal: {
    backgroundColor: 'white',
    margin: 0,
  },
  locationSearchMainContainer: {
    backgroundColor: 'grey',
    flex: 1,
  },
  backIcon: {
    paddingHorizontal: 10,
  },

  textInputContainer: {
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: 'grey',
    alignItems: 'center',
    borderBottomEndRadius: 10,
    borderBottomStartRadius: 10,
    elevation: 5,
  },
  textInput: {
    height: 50,
    color: '#5d5d5d',
    fontSize: 16,
  },
  predefinedPlacesDescription: {
    color: '#1faadb',
  },
});
