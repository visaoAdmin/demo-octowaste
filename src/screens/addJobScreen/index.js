import {useState} from 'react';
import {View, Text} from 'react-native';
import {Menu, Button, Divider} from 'react-native-paper';
import BackIcon from '../../../assets/common/backArrow.svg';
import ButtonPrimary from '../../common/buttonPrimary';
import JobItem from '../../components/job/jobItem';
import JobPrice from '../../components/job/jobPrice';
import JobAdditionalInfo from '../../components/job/jobAdditionalInfo';
import JobPoc from '../../components/job/jobPoc';
import JobPickUpDate from '../../components/job/jobPickupdate';
import JobPickupAddress from '../../components/job/jobPickupAddress';
import JobDropAddress from '../../components/job/jobDropAddress';
import JobValidator from '../../utilities/validators/jobsValidator';

import map from 'lodash/map';
import assign from 'lodash/assign';
import get from 'lodash/get';

const Test = () => {
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);

  const closeMenu = () => setVisible(false);

  return (
    <View
      style={{
        paddingTop: 50,
        flexDirection: 'row',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 1,
      }}>
      <Menu
        visible={visible}
        onDismiss={closeMenu}
        anchor={<Button onPress={openMenu}>Show menu</Button>}>
        <Menu.Item onPress={() => {}} title="Item 1" />
        <Menu.Item onPress={() => {}} title="Item 2" />
        <Divider />
        <Menu.Item onPress={() => {}} title="Item 3" />
      </Menu>
    </View>
  );
};

const AddJobScreen = () => {
  const [step, setStep] = useState(1);
  const currentDate = new Date();
  console.log('check -->', currentDate);
  const [job, setJob] = useState({
    items: {value: [], errorMessage: null},
    price: {value: undefined, errorMessage: null},
    comments: {value: undefined, errorMessage: null},
    name: {value: undefined, errorMessage: null},
    phone: {value: undefined, errorMessage: null},
    date: {value: undefined, errorMessage: null},
    time: {value: undefined, errorMessage: null},
    pickup_address: {value: undefined, errorMessage: null},
    dropoff_address: {value: undefined, errorMessage: null},
  });

  const onClickSave = () => {
    let payload = {};
    if (step === 1) {
      map(job, (obj, key) =>
        assign(payload, {
          [`${key}`]: get(obj, 'value'),
        }),
      );
      let validatorObj = new JobValidator().validate(
        payload,
        'create-job-step1',
        payload,
      );
      if (get(validatorObj, 'error')) {
        map(job, (obj, key) => {
          job[`${key}`].errorMessage = null;
        });
        map(get(validatorObj, 'errorMessage'), (message, index) => {
          job[`${index}`].errorMessage = message[0];
        });
        setJob({...job});
        return
      }
      setStep(2)
    }
  };

  console.log('check job->', job);

  return (
    <View className="flex-column   bg-white" style={{
      position: 'relative',
      zIndex: 1,
    }}>
      <View className="basis-1/12 bg-backgroundprimary flex-row items-center justify-between relative">
        <View className="flex-row space-x-6 pl-4 ">
          <BackIcon />
          <Text className="text-2xl ml-3 text-tertiary">Add Job</Text>
        </View>

        <View className="pr-6">
          <Text className="text-sm text-tertiary font-medium">
            Steps {step} of 2
          </Text>
        </View>
      </View>
      {step === 2 && (
        <View className="basis-5/6 pt-10 px-4 relative">
          <View key="1">
            <JobItem job={job} setJob={setJob} />
          </View>
          <View key="2">
            <JobPrice job={job} setJob={setJob} />
          </View>
          <View key="3">
            <JobAdditionalInfo job={job} setJob={setJob} />
          </View>
        </View>
      )}

      {step === 1 && (
        <View className="basis-5/6 pt-10 px-4 relative">
          <JobPoc job={job} setJob={setJob} />
          <JobPickUpDate job={job} setJob={setJob} />
          <JobPickupAddress job={job} setJob={setJob}/>
          <JobDropAddress />
        </View>
      )}
      <View className="basis-1/12 justify-center px-4 border-t border-t-selectedprimary ">
        <ButtonPrimary
          title="Save"
          type="primary"
          onClick={() => onClickSave()}
        />
      </View>
    </View>
  );
};

export default AddJobScreen;
