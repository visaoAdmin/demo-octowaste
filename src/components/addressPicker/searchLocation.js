import React from 'react';
import {TouchableOpacity, View, StyleSheet} from 'react-native';
import get from 'lodash/get';
import Config from 'react-native-config';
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
    <View className="bg-backgroundprimary h-full" >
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
        onPress={(data) => {
          onSearch(data);
        }}
        query={{
          key: Config.GOOGLE_MAPS_API_KEY,
          language: 'en',
          keepResultsAfterBlur: true,
          components: 'country:au'
        }}
        styles={{
          textInputContainer: styles.textInputContainer,
          textInput: styles.textInput,
          predefinedPlacesDescription: styles.predefinedPlacesDescription, 
        }}
        textInputProps={{
          placeholderTextColor: 'gray',
        }}
        keepResultsAfterBlur={true}      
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
