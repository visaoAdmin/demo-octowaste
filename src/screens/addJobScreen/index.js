import {useState, useEffect} from 'react';
import { useDispatch } from 'react-redux';
import {View, Text, ScrollView} from 'react-native';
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
import { validatejobStep1 } from '../../utilities/jobs';
import { validateJobStep, validatejobStep2 } from '../../redux/actions/jobAction';
import Loader from '../../common/Loader';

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
  const dispatch = useDispatch()
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false)
  const [jobConfig, setJobConfig] = useState(null)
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

  const onValidateJobStep = (payload, step) => {
    setLoading(true);
    dispatch(validateJobStep(payload, step))
      .then(() => {
        if(step===1) setStep(2)
        setLoading(false);
      })
      .catch(error => {
        map(get(error, 'errors'), (message, index) => {
          job[`${index}`].errorMessage = message[0];
        });
        setJob({...job});
        setLoading(false);
      });
  };

  const onClickSave = () => {
    switch(step){
      case 1:
        if(validatejobStep1(job,setJob)) return //validation on frontend
        else  onValidateJobStep({},1) //make payload here and hit api (backend)
      case 2:
        if(validatejobStep2(job,setJob)) return //validation on frontend
        else onValidateJobStep({},2) //make payload here and hit api (backend)
    }
    }

    const fetchJobConfig=()=>{

    }

    useEffect(()=>{
      fetchJobConfig()
    },[])

  return (
    <View className="flex-column   bg-white" style={{
      position: 'relative',
      zIndex: 1,
    }}>
      <Loader loading={loading} />
     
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
        <View className="basis-5/6 pt-10 relative">
          <ScrollView className="px-4" >
            <JobItem job={job} setJob={setJob} />
            <JobPrice job={job} setJob={setJob} />
            <JobAdditionalInfo job={job} setJob={setJob} />
            </ScrollView>
        </View>
      )}

      {step === 2 && (
        <View className="basis-5/6 pt-10  relative">
           <ScrollView className="px-4" >
          <JobPoc job={job} setJob={setJob} />
          <JobPickUpDate job={job} setJob={setJob} />
          <JobPickupAddress job={job} setJob={setJob}/>
          <JobDropAddress />
          </ScrollView>
        </View>
      )}
      
      <View className="basis-1/12  justify-center px-4 border-t border-t-selectedprimary ">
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
