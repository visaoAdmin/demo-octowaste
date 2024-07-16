import {useState} from 'react';
import {View, Text} from 'react-native';
import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import JobValidator from '../../../utilities/validators/jobsValidator';
import Icon from 'react-native-vector-icons/MaterialIcons';

import get from 'lodash/get';
import assign from 'lodash/assign';
import map from 'lodash/map';

const personContactInitialValue = {
  name: {value: undefined, errorMessage: null},
  phone: {value: undefined, errorMessage: null},
};

const JobPoc = ({job, setJob}) => {
  const [personContact, setPersonContact] = useState({
    data: {
      name: {value: get(job, 'name.value'), errorMessage: null},
      phone: {value: get(job, 'phone.value'), errorMessage: null},
    },
    edit: false,
    visible: false,
  });

  const toggleModal = (edit = false) => {
    if (edit) {
      assign(personContact, {
        data: {
          name: {value: get(job, 'name.value'), errorMessage: null},
          phone: {value: get(job, 'phone.value'), errorMessage: null},
        },
        edit: edit,
        visible: !get(personContact, 'visible'),
      });
    } else {
      assign(personContact, {
        visible: !get(personContact, 'visible'),
      });
    }
    setPersonContact({...personContact});
  };

  const handleInput = (value, key) => {
    const obj = {};
    assign(obj, {
      value,
      errorMessage: null,
    });
    get(personContact, 'data')[`${key}`] = obj;
    setPersonContact({...personContact});
  };

  const onSave = () => {
    let payload = {};
    map(get(personContact, 'data'), (obj, key) =>
      assign(payload, {
        [`${key}`]: get(obj, 'value'),
      }),
    );
    let validatorObj = new JobValidator().validate(
      payload,
      'person-contact',
      payload,
    );
    if (get(validatorObj, 'error')) {
      map(get(validatorObj, 'errorMessage'), (message, index) => {
        get(personContact, 'data')[`${index}`].errorMessage = message[0];
      });
      setPersonContact({...personContact});
    } else {
      assign(job, {
        name: {
          value: get(personContact, 'data.name.value'),
          errorMessage: null,
        },
        phone: {
          value: get(personContact, 'data.phone.value'),
          errorMessage: null,
        },
      });

      setPersonContact({
        data: personContactInitialValue,
        edit: false,
        visible: false,
      });
      setJob({...job});
    }
  };

  return (
    <View>
      <JobEntitySection
        label="Person of contact"
        onClickIcon={toggleModal}
        errorMessage={
          get(job, 'name.errorMessage') && 'The Person of contact are required.'
        }
        icon={
          get(job, 'name.value') && (
            <Icon
              name="mode-edit"
              size={24}
              onPress={() => toggleModal(true)}
            />
          )
        }>
        {get(job, 'name.value') && get(job, 'phone.value') ? (
          <View className="p-4 space-y-1">
            <Text className="text-tertiaryLight text-sm">
              {get(job, 'name.value')}
            </Text>
            <Text className="text-tertiaryLight text-xs">
              {get(job, 'phone.value')}
            </Text>
            <View className=" flex flex-row space-x-2 items-center  py-2 ">
              <Icon
                color={'#8e8e8e'}
                name="info-outline"
                size={14}
                onPress={() => toggleModal(true)}
              />
              <Text className="text-[#8e8e8e] text-xs">
                Contact details of person available at Pickup site.
              </Text>
            </View>
          </View>
        ) : (
          <View className="p-4">
            <Text>Add PoC</Text>
          </View>
        )}
      </JobEntitySection>
      <Overlay
        visible={get(personContact, 'visible')}
        toggle={toggleModal}
        footer={
          <ButtonPrimary
            title="Save"
            type="primary"
            extraProps={{className: 'w-full'}}
            onClick={() => onSave()}
          />
        }>
        <Text className="mb-4 text-base	font-normal text-textprimary">
          Add person of contact
        </Text>
        <InputPrimary
          label={'Name'}
          errorMessage={get(personContact, 'data.name.errorMessage') || null}
          required={true}
          Props={{
            value: get(personContact, 'data.name.value') || null,
            onChangeText: text => {
              handleInput(text, 'name');
            },
          }}
        />
        <InputPrimary
          label={'Contact Number'}
          errorMessage={get(personContact, 'data.phone.errorMessage') || null}
          required={true}
          Props={{
            keyboardType: 'phone-pad',
            returnKeyType: 'done',
            value: get(personContact, 'data.phone.value') || null,
            onChangeText: text => {
              handleInput(text, 'phone');
            },
          }}
        />
      </Overlay>
    </View>
  );
};

export default JobPoc;
