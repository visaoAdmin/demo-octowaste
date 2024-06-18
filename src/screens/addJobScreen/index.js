import {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import map from "lodash/map"
import BackIcon from '../../../assets/common/backArrow.svg';
import ButtonPrimary from '../../common/buttonPrimary';
import JobItem from '../../components/job/jobItem';
import JobPrice from '../../components/job/jobPrice';
import JobAdditionalInfo from '../../components/job/jobAdditionalInfo';
import JobPoc from '../../components/job/jobPoc';
import JobPickUpDate from '../../components/job/jobPickupdate';
import JobPickupAddress from '../../components/job/jobPickupAddress';
import JobDropAddress from '../../components/job/jobDropAddress';
import {validateJobStep, createJob} from '../../redux/actions/jobAction';
import {
  validatejobStep1,
  validatejobStep2,
  getJobStep1Payload,
  getJobStep2Payload,
} from '../../utilities/jobs';
import Loader from '../../common/Loader';
import {HOME_SCREEN} from '../../constants/routes';
import {showMessage} from '../../utilities/helpers';
import {JOB_CREATED_SUCCESS} from '../../constants/messages';

const AddJobScreen = ({route}) => {
  const {navigation} = route.params;
  const dispatch = useDispatch();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [payload, setPayload] = useState({});
  const user = useSelector(state => get(state, 'user.user'));
  const [job, setJob] = useState({
    items: {value: [], errorMessage: null},
    price: {value: undefined, errorMessage: null},
    comments: {value: undefined, errorMessage: null},
    name: {value: get(user, 'name'), errorMessage: null},
    phone: {value: get(user, 'phone'), errorMessage: null},
    date: {value: undefined, errorMessage: null},
    time: {value: undefined, errorMessage: null},
    pickup_address: {value: undefined, errorMessage: null},
    drop_off_address: {value: undefined, errorMessage: null},
  });

  const addJob = payload => {
    setLoading(true);
    dispatch(createJob(payload))
      .then(() => {
        setLoading(false);
        showMessage(JOB_CREATED_SUCCESS);
        navigation.navigate(HOME_SCREEN);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const validateStep = (payload, step, finalPayload = {}) => {
    setLoading(true);
    dispatch(validateJobStep(payload, step))
      .then(() => {
        step === 1 ? setStep(2) : addJob(finalPayload);
        setLoading(false);
      })
      .catch((error) => {
        map(get(error, 'errors'), (message, index) => {
          job[`${index==="pickup_date" ? "date" : {index}}`].errorMessage = message[0];
        });
        setJob({...job});
        setLoading(false);
      });
  };

  const onClickSave = () => {
    
    switch (step) {
      case 1:
        if (!validatejobStep1(job, setJob)) {
          const step1Payload = getJobStep1Payload(job);
          setPayload(step1Payload);
          validateStep(step1Payload, 1);
        }
        break;
      case 2:
        if (!validatejobStep2(job, setJob)) {
          const step2Payload = getJobStep2Payload(job);
          const finalPayload = {...payload, ...step2Payload};
          validateStep(getJobStep2Payload(job), 2, finalPayload);
        }
        break;
      default:
        break;
    }
  };

  return (
    <View
      className="flex-column   bg-white"
      style={{
        position: 'relative',
        zIndex: 1,
      }}>
      <Loader loading={loading} />
      <View className="basis-1/12 bg-backgroundprimary flex-row items-center justify-between relative">
        <TouchableOpacity onPress={() => step === 1 ? navigation.navigate(HOME_SCREEN) : setStep(1)}>
          <View className="flex-row space-x-6 pl-4 ">
            <BackIcon />
            <Text className="text-2xl ml-3 text-tertiary">Add Job</Text>
          </View>
        </TouchableOpacity>

        <View className="pr-6">
          <Text className="text-sm text-tertiary font-medium">
            Steps {step} of 2
          </Text>
        </View>
      </View>
      {step === 1 && (
        <View className="basis-5/6 pt-5 relative">
          <ScrollView className="px-4 " keyboardShouldPersistTaps = 'always'>
            <View key="1">
              <JobItem job={job} setJob={setJob} />
            </View>
            <View key="2">
              <JobPrice job={job} setJob={setJob} />
            </View>
            <View key="3">
              <JobAdditionalInfo job={job} setJob={setJob} />
            </View>
          </ScrollView>
        </View>
      )}

      {step === 2 && (
        <View className="basis-5/6 pt-5 relative">
          <ScrollView className="px-4 ">
            <JobPoc job={job} setJob={setJob} />
            <JobPickUpDate job={job} setJob={setJob} />
            <JobPickupAddress job={job} setJob={setJob} />
            <JobDropAddress job={job} setJob={setJob} />
          </ScrollView>
        </View>
      )}
      <View className="basis-1/12 justify-center px-4 border-t border-t-selectedprimary ">
        <ButtonPrimary
          title={step === 1 ? 'Save' : 'Submit'}
          type="primary"
          onClick={() => onClickSave()}
        />
      </View>
    </View>
  );
};

export default AddJobScreen;
