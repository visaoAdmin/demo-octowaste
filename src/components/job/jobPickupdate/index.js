import {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import DatePicker from 'react-native-date-picker';

import JobEntitySection from '../jobEntitySection';
import Overlay from '../../../common/overlay';
import InputPrimary from '../../../common/inputPrimary';
import ButtonPrimary from '../../../common/buttonPrimary';
import JobValidator from '../../../utilities/validators/jobsValidator';
import Icon from 'react-native-vector-icons/MaterialIcons';

import moment from 'moment';
import get from 'lodash/get';
import assign from 'lodash/assign';
import map from 'lodash/map';

export const JobPickUpForm = ({job, visible, toggleModal, onSubmitValue}) => {
  const [dateTime, setDateTime] = useState({
    data: {
      date: {
        value: get(job, 'date.value', null)
          ? get(job, 'date.value', null)
          : undefined,
        errorMessage: null,
      },
      time: {
        value: get(job, 'time.value', null)
          ? get(job, 'time.value', null)
          : undefined,
        errorMessage: null,
      },
    },
    type: 'date',
    visible: false,
    edit: false,
  });

  const toggleClock = (visible, type) => {
    assign(dateTime, {
      visible: visible,
      type: type,
    });
    setDateTime({...dateTime});
  };

  const closeModal = () => {
    assign(dateTime, {
      visible: !get(dateTime, 'visible'),
    });
    setDateTime({...dateTime});
  };

  const onDateTimeConfirm = d => {
    if (get(dateTime, 'type') === 'date') {
      assign(get(dateTime, 'data.date'), {
        value: moment(d).format('YYYY-MM-DD'),
        errorMessage: null,
      });
      assign(get(dateTime, 'data.time'), {
        value: undefined,
        errorMessage: null,
      });
    } else {
      assign(get(dateTime, 'data.time'), {
        value: moment(d).format('HH:mm'),
        errorMessage: null,
      });
    }
  };

  const onSave = () => {
    let payload = {};
    map(get(dateTime, 'data'), (obj, key) =>
      assign(payload, {
        [`${key}`]: get(obj, 'value'),
      }),
    );
    let validatorObj = new JobValidator().validate(
      payload,
      'date-time',
      payload,
    );
    map(get(dateTime, 'data'), (obj, key) => {
      get(dateTime, 'data')[`${key}`].errorMessage = null;
    });
    if (get(validatorObj, 'error')) {
      map(get(validatorObj, 'errorMessage'), (message, index) => {
        get(dateTime, 'data')[`${index}`].errorMessage = message[0];
      });
      setDateTime({...dateTime});
      return;
    }
    assign(job, {
      date: {value: get(dateTime, 'data.date.value'), errorMessage: null},
      time: {value: get(dateTime, 'data.time.value'), errorMessage: null},
    });
    onSubmitValue(job);
  };

  return (
    <Overlay
      visible={visible}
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
        Pick-up details
      </Text>

      <TouchableOpacity
        onPress={() => {
          console.log('@@called TouchableOpacity');
          toggleClock(true, 'date');
        }}>
        <View pointerEvents="none">
          <InputPrimary
            label={'Select Date'}
            errorMessage={get(dateTime, 'data.date.errorMessage') || null}
            required={true}
            Props={{
              value: get(dateTime, 'data.date.value')
                ? moment(get(dateTime, 'data.date.value'), 'YYYY-MM-DD').format(
                    'DD-MM-YYYY',
                  )
                : null,
              disabled: true,
            }}
          />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          toggleClock(true, 'time');
        }}>
        <View pointerEvents="none">
          <InputPrimary
            Props={{
              value: get(dateTime, 'data.time.value')
                ? moment(get(dateTime, 'data.time.value'), 'hh:mm A').format(
                    'h:mm a',
                  )
                : null,
              disabled: true,
            }}
            required={true}
            label={'Select Time'}
            errorMessage={get(dateTime, 'data.time.errorMessage') || null}
          />
        </View>
      </TouchableOpacity>
      <DatePicker
        modal
        mode={get(dateTime, 'type')}
        open={get(dateTime, 'visible')}
        date={
          get(job, 'date.value')
            ? get(dateTime, 'type') === 'date'
              ? moment(get(job, 'date.value'), 'YYYY-MM-DD').toDate()
              : moment(get(job, 'time.value'), 'HH:mm').toDate()
            : moment().add(1, 'days').toDate()
        }
        minimumDate={
          get(dateTime, 'type') === 'date'
            ? moment().add(1, 'days').toDate()
            : moment(get(dateTime, 'data.date.value')).isAfter(
                moment().add(1, 'days'),
              )
            ? undefined
            : moment().add(1, 'days').toDate()
        }
        onConfirm={d => {
          onDateTimeConfirm(d);
          closeModal();
        }}
        onCancel={() => {
          closeModal();
        }}
      />
    </Overlay>
  );
};

const JobPickUpDate = ({job, setJob}) => {
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };

  return (
    <View>
      <JobEntitySection
        errorMessage={
          get(job, 'date.errorMessage') ? get(job, 'date.errorMessage') : ''
        }
        label="Pick-up Date & Time"
        onClickIcon={toggleModal}
        icon={
          get(job, 'date.value') && (
            <Icon
              name="mode-edit"
              size={24}
              onPress={() => toggleModal(true)}
            />
          )
        }>
        <View>
          <View className="p-4">
            <Text className="text-sm text-tertiaryLight">
              {get(job, 'date.value')
                ? moment(get(job, 'date.value'), 'YYYY-MM-DD').format(
                    'DD-MMM-YYYY',
                  )
                : 'Date'}
            </Text>
          </View>
          <View className="border  border-selectedprimary" />
          <View className="p-4">
            <Text className="text-sm text-tertiaryLight">
              {get(job, 'time.value')
                ? moment(get(job, 'time.value'), 'HH:mm').format('hh:mm A')
                : 'Time'}
            </Text>
          </View>
        </View>
      </JobEntitySection>
      {visible && (
        <JobPickUpForm
          job={job}
          visible={visible}
          toggleModal={toggleModal}
          onSubmitValue={jobObject => {
            setJob({...jobObject});
            toggleModal();
          }}
        />
      )}
    </View>
  );
};

export default JobPickUpDate;
