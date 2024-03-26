import {useState} from 'react';
import {View, Text} from 'react-native';

import BackIcon from '../../../assets/common/backArrow.svg';
import ButtonPrimary from '../../common/buttonPrimary';
import JobItem from '../../components/job/jobItem';
import JobPrice from '../../components/job/jobPrice';
import JobAdditionalInfo from '../../components/job/jobAdditionalInfo';
import JobPoc from '../../components/job/jobPoc';
import JobPickUpDate from '../../components/job/jobPickupdate';
import JobPickupAddress from '../../components/job/jobPickupAddress';
import JobDropAddress from '../../components/job/jobDropAddress';

import get from 'lodash/get'
import { Item } from 'react-native-paper/lib/typescript/components/Drawer/Drawer';

const AddJobScreen = () => {
  const [step, SetStep] = useState(1);
  const [job, setJob] = useState({
    items : [],
    price  : 0,
    comments :undefined
  })

  console.log('check job values-->',job)

  return (
    <View className="flex-column   bg-white">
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
      {step === 1 && (
        <View className="basis-5/6 pt-10 px-4 relative">
          <JobItem job={job} setJob={setJob} />
          <JobPrice job={job} setJob={setJob} />
          <JobAdditionalInfo job={job} setJob={setJob}/>
        </View>
      )}

      {step === 2 && (
        <View className="basis-5/6 pt-10 px-4 relative">
          <JobPoc />
          <JobPickUpDate />
          <JobPickupAddress />
          <JobDropAddress />
        </View>
      )}
      <View className="basis-1/12 justify-center px-4 border-t border-t-selectedprimary ">
        <ButtonPrimary title="Save" type="primary" onClick={() => SetStep(2)} />
      </View>
    </View>
  );
};

export default AddJobScreen;
