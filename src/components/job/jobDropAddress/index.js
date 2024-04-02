import {useState} from 'react';
import {View, Text} from 'react-native';
import get from 'lodash/get';
import assign from 'lodash/assign';
import map from 'lodash/map';

import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import AddressPicker from '../../../components/addressPicker';
import {extractAddress} from '../../../utilities/helpers';
import JobValidator from '../../../utilities/validators/jobsValidator';
import {getAddress} from '../../../utilities/helpers';
import {EmptyLocation} from '../../basic';

const JobDropUpAddress = ({job, setJob}) => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };
  const [formValues, setFormValues] = useState({
    address_1: {value: undefined, errorMessage: null},
    address_2: {value: undefined, errorMessage: null},
    postal_code: {value: undefined, errorMessage: null},
    suburb: {value: undefined, errorMessage: null},
    city: {value: undefined, errorMessage: null},
    state: {value: undefined, errorMessage: null},
    lat: {value: undefined, errorMessage: null},
    lng: {value: undefined, errorMessage: null},
    place_id: {value: undefined, errorMessage: null},
  });

  const onSuccess = location => {
    const address = extractAddress(location);
    assign(formValues, {
      address_1: {value: get(address, 'address_1'), errorMessage: null},
      address_2: {value: get(address, 'address_2'), errorMessage: null},
      postal_code: {value: get(address, 'postal_code'), errorMessage: null},
      suburb: {value: get(address, 'suburb'), errorMessage: null},
      city: {value: get(address, 'city'), errorMessage: null},
      lat: {value: get(address, 'lat'), errorMessage: null},
      lng: {value: get(address, 'lng'), errorMessage: null},
      place_id: {value: get(address, 'place_id'), errorMessage: null},
    });
    setFormValues({...formValues});
  };

  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      ...get(formValues, key),
      value,
      errorMessage: null,
    });
    formValues[`${key}`] = obj;
    setFormValues({...formValues});
  };

  const onSave = () => {
    let payload = {};
    map(formValues, (obj, key) =>
      assign(payload, {
        [`${key}`]: get(obj, 'value'),
      }),
    );
    let validatorObj = new JobValidator().validate(payload, 'address', payload);
    if (get(validatorObj, 'error')) {
      map(get(validatorObj, 'errorMessage'), (message, index) => {
        formValues[`${index}`].errorMessage = message[0];
      });
      setFormValues({...formValues});
      return;
    }
    assign(get(job, 'drop_off_address'), {
      value: payload,
    });
    setJob({...job});
    toggleModal();
  };

  return (
    <View>
      <JobEntitySection
        label="Drop off address (optional)"
        onClickIcon={toggleModal}>
        <View className="p-5">
          <Text className="text-xm text-label">
            {get(job, 'drop_off_address.value')
              ? getAddress(get(job, 'drop_off_address.value'))
              : 'Add your address details'}
          </Text>
        </View>
      </JobEntitySection>
      <Overlay
        visible={visible}
        toggle={toggleModal}
        footer={
          <ButtonPrimary
            title="Save"
            type="primary"
            Props={{className: 'w-full'}}
            onClick={onSave}
          />
        }>
        <Text className="mb-4 text-base	font-normal text-textprimary">
          Add Drop address
        </Text>
        <AddressPicker onSuccess={onSuccess} />
        {get(formValues, 'place_id.value') ? (
          <>
            <InputPrimary
              label={'Address 1'}
              errorMessage={get(formValues, 'address_1.errorMessage') || null}
              Props={{
                key: '1',
                value: get(formValues, 'address_1.value') || null,
                onChangeText: text => {
                  handleInput(text, 'address_1');
                },
              }}
            />
            <InputPrimary
              label={'Address 2'}
              errorMessage={get(formValues, 'address_2.errorMessage') || null}
              Props={{
                key: '2',
                value: get(formValues, 'address_2.value') || null,
                onChangeText: text => {
                  handleInput(text, 'address_2');
                },
              }}
            />
            <InputPrimary
              label={'Postal code'}
              errorMessage={get(formValues, 'postal_code.errorMessage') || null}
              Props={{
                key: '3',
                value: get(formValues, 'postal_code.value') || null,
                onChangeText: text => {
                  handleInput(text, 'postal_code');
                },
              }}
            />
            <InputPrimary
              label={'Suburb'}
              errorMessage={get(formValues, 'suburb.errorMessage') || null}
              Props={{
                key: '4',
                value: get(formValues, 'suburb.value') || null,
                onChangeText: text => {
                  handleInput(text, 'suburb');
                },
              }}
            />
            <InputPrimary
              label={'City'}
              errorMessage={get(formValues, 'city.errorMessage') || null}
              Props={{
                key: '5',
                value: get(formValues, 'city.value') || null,
                onChangeText: text => {
                  handleInput(text, 'city');
                },
              }}
            />
          </>
        ) : (
          <EmptyLocation />
        )}
      </Overlay>
    </View>
  );
};

export default JobDropUpAddress;
