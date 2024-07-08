import Toast from 'react-native-toast-message';
import {Platform} from 'react-native';
import axios from 'axios';
import Config from 'react-native-config';
import get from 'lodash/get';
import assign from 'lodash/assign';
import map from 'lodash/map';
import isNull from 'lodash/isNull';
import isUndefined from 'lodash/isUndefined';
import isEmpty from 'lodash/isEmpty';
import flatten from 'lodash/flatten';
import includes from 'lodash/includes';

import VisaIcon from '../../assets/icons/payment/visa.svg';
import MastercardIcon from '../../assets/icons/payment/mastercard.svg';
import DefaultIcon from '../../assets/icons/payment/card.svg';

export const getSource = () => {
  return Platform.OS === 'ios' ? 2 : 3;
};

export const showMessage = (
  text1 = '',
  type = 'success',
  position = 'top',
  visibilityTime = 4000,
  text2 = '',
) => {
  Toast.show({
    type,
    position,
    text1,
    text2,
    visibilityTime,
    coverScreen: false,
  });
};

export const truncateText = (input, length) => {
  if (input.length > length) {
    return `${input.substring(0, length)}...`;
  }
  return input;
};

export const getUrl = (apiPath, params = null) => {
  let paramString = '';
  let firstParam = true;
  if (params) {
    paramString += '?';
    map(params, (value, key) => {
      if (firstParam) {
        paramString += `${key}=${value}`;
        firstParam = false;
      } else {
        paramString += `&${key}=${value}`;
      }
    });
  }
  return `${apiPath}${paramString}`;
};

export const extractAddress = place => {
  const address = {
    city: '',
    suburb: '',
    postal_code: '',
    country: '',
    address_1: '',
    address_2: '',
    state: '',
  };

  if (!Array.isArray(place?.address_components)) {
    return address;
  }

  const allTypes = flatten(
    map(place.address_components, component => get(component, 'types')),
  );

  place.address_components.forEach(component => {
    const types = get(component, 'types');
    const value = get(component, 'long_name');

    if (types.includes('subpremise')) {
      address.address_1 = value;
    }

    if (types.includes('street_number')) {
      address.address_1 = address.address_1
        ? `${address.address_1}, ${value}`
        : value;
    }

    if (types.includes('premise')) {
      address.address_1 = address.address_1
        ? `${address.address_1}, ${value}`
        : value;
    }

    if (includes(allTypes, 'sublocality') && types.includes('route')) {
      address.address_1 = address.address_1
        ? `${address.address_1},${value}`
        : value;
    }

    if (!includes(allTypes, 'sublocality') && types.includes('route')) {
      address.address_2 = address.address_2
        ? `${address.address_2},${value}`
        : value;
    }

    if (types.includes('sublocality')) {
      address.address_2 = address.address_2
        ? `${address.address_2},${value}`
        : value;
    }

    if (types.includes('locality')) {
      address.suburb = value;
    }

    if (types.includes('administrative_area_level_2')) {
      address.city = value;
    }
    if (types.includes('administrative_area_level_1')) {
      address.state = value;
    }

    if (types.includes('postal_code')) {
      address.postal_code = value;
    }

    if (types.includes('country')) {
      address.country = value;
    }
  });

  assign(address, {
    place_id: get(place, 'place_id'),
    lat: get(place, 'geometry.location.lat'),
    lng: get(place, 'geometry.location.lng'),
  });

  return address;
};

export const getGeoCodeFromPlaceId = async placeId => {
  const url = `/maps/api/geocode/json?key=${Config.GOOGLE_MAPS_API_KEY}&place_id=${placeId}`;
  const instance = axios.create({
    baseURL: 'https://maps.googleapis.com',
    timeout: 1000,
  });

  return instance
    .get(url)
    .then(response => response.data)
    .then(result => {
      return get(result, 'results.0');
    })
    .catch(error => {
      throw error;
    });
};

export const getAddress = addressObj => {
  const add1 = get(addressObj, 'address_1') ? get(addressObj, 'address_1') : '';
  const add2 = get(addressObj, 'address_2')
    ? `, ${get(addressObj, 'address_2')}`
    : '';
  const postalCode = get(addressObj, 'postal_code')
    ? `, ${get(addressObj, 'postal_code')}`
    : '';
  const suburb = get(addressObj, 'suburb')
    ? `, ${get(addressObj, 'suburb')}`
    : '';

  return `${add1}${add2}${suburb}${postalCode}`;
};

export const getButtonDisabled = (values, keys = []) => {
  let flag = false;
  map(keys, key => {
    const val = get(values, `${key}.value`);

    if (isEmpty(val) || isNull(val) || isUndefined(val)) {
      flag = true;
    }
  });
  return flag;
};

export const getCardIcon = type => {
  switch (type) {
    case 'visa':
      return <VisaIcon width={60} height={30} />;
    case 'mastercard':
      return <MastercardIcon width={60} height={25} />;
    default:
      return <DefaultIcon width={60} height={30} />;
  }
};

export const getFontSize = text => {
  const valueLength = String(text).length;
  switch (true) {
    case valueLength <= 6:
      return 'text-3xl';
    case valueLength <= 9:
      return 'text-2xl';
    case valueLength <= 11:
      return 'text-xl';
    case valueLength <= 13:
      return 'text-lg';
    default:
      return 'text-base';
  }
};
