import {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import get from 'lodash/get';
import map from 'lodash/map';
import assign from 'lodash/assign';

import ButtonPrimary from '../../common/buttonPrimary';
import JobItemDetails from '../../components/jobDetails/jobItem';
import JobPoc from '../../components/jobDetails/jobPoc';
import JobPrice from '../../components/jobDetails/jobPrice';
import JobPickUpdate from '../../components/jobDetails/jobPickUpdate';
import JobPickupAddress from '../../components/jobDetails/JobPickupAddress';
import JobComment from '../../components/jobDetails/jobComment';

import {HOME_SCREEN} from '../../constants/routes';
import Loader from '../../common/Loader';
import {showMessage} from '../../utilities/helpers';
import {
  getJobsDetails,
  applyJob,
  rejectJob,
} from '../../redux/actions/jobAction';
import {
  JOB_ACCEPTED_SUCCESS,
  JOB_REJECTED_SUCCESS,
} from '../../constants/messages';
import Overlay from '../../common/overlay';
import ConfirmationModal from '../../common/confirmationModal';
import SuccessIcon from '../../../assets/common/success.svg';
import BackIcon from '../../../assets/common/backArrow.svg';

const JobDetailsScreen = (props) => {
  console.log('check props ds -->',props)
  const {navigation, } = props;

  const params = get(props,'route.params')

  const user = useSelector(state => get(state, 'user.user'));
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [jobDetails, setJobDetails] = useState({
    data: {},
    items: [],
  });
  const [jobAction, setJobAction] = useState({
    visible: false,
    heading: '',
    subHeading: '',
    onSuccess: () => {},
    buttonText: '',
  });

  const [confirmationModal, setConfirmationModal] = useState({
    visible: false,
    message: '',
    onOk: () => {},
  });

  const toggleConfirmationModal = (message, onOk = () => {}) => {
    assign(confirmationModal, {
      visible: !get(confirmationModal, 'visible'),
      message,
      onOk,
    });
    setConfirmationModal({...confirmationModal});
  };

  const fetchJobDetails = () => {
    setLoading(true);
    dispatch(getJobsDetails(get(params,'jobId')))
      .then(result => {
        const jobItems = map(get(result, 'items'), item => ({
          ...item,
          type: get(item, 'type.value'),
          type_name: get(item, 'type.name'),
          brand: get(item, 'brand.name'),
          category: get(item, 'category.name'),
          packaging_type: get(item, 'packaging.name'),
          weight: {
            value: get(item, 'weight.value'),
            unit: get(item, 'weight.unit.value'),
          },
          serial_number: get(item, 'serial_no'),
          package_dimension: {
            size: get(item, 'package_dimension.size'),
            unit: get(item, 'package_dimension.unit.value'),
          },
        }));
        assign(jobDetails, {
          data: result,
          items: jobItems,
        });
        setJobDetails({...jobDetails});
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  const toggleActionModal = (
    visible,
    heading,
    subHeading,
    onSuccess,
    buttonText,
  ) => {
    assign(jobAction, {
      visible,
      heading,
      subHeading,
      onSuccess,
      buttonText,
    });
    setJobAction({...jobAction});
  };

  const onAcceptJob = () => {
    const payload = {
      uuid: get(params,'jobId'),
      status: 1,
    };
    setLoading(true);
    dispatch(applyJob(payload))
      .then(() => {
        showMessage(JOB_ACCEPTED_SUCCESS);
        toggleConfirmationModal()
        toggleActionModal(
          true,
          'Job Accepted',
          'The Job will appear on the day of pick-up in the calendar section.',
          () => toggleActionModal(false),
          'Done',
        );

        fetchJobDetails();
        setLoading(false);
      })
      .catch((error) => {
        if(get(error,'code')===1){
          toggleConfirmationModal()
          fetchJobDetails()
        }
        setLoading(false);
      });
  };

  const onRejectJob = () => {
    const payload = {
      uuid: get(params,'jobId'),
    };
    setLoading(true);
    dispatch(rejectJob(payload))
      .then(() => {
        showMessage(JOB_REJECTED_SUCCESS);
        toggleConfirmationModal()
        toggleActionModal(
          true,
          'Job Rejected',
          'The job has been declined. You can check from the plenty of other jobs on the jobs page.',
          () => navigation.navigate(HOME_SCREEN),
          'Check Jobs',
        );
        fetchJobDetails();
        setLoading(false);
      })
      .catch(() => { 
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchJobDetails();
  }, []);

  return (
    <View
      className="flex-column   bg-white"
      style={{
        position: 'relative',
        zIndex: 1,
      }}>
      <Loader loading={loading} />
      <TouchableOpacity
        onPress={() => navigation.navigate(get(params,'onBack'))}
        className="basis-1/12 bg-backgroundprimary flex-row items-center justify-between relative">
        <View className="flex-row space-x-6 pl-4 ">
          <BackIcon />
          <Text className="text-2xl ml-3 text-tertiary">Job details</Text>
        </View>
      </TouchableOpacity>
      <View className="basis-5/6 pt-10  relative">
        <ScrollView className="px-4">
          <JobItemDetails jobItems={get(jobDetails, 'items')} />
          <JobPrice price={get(jobDetails, 'data.price')} />
          <JobPoc contact={get(jobDetails, 'data.contact_person_details')} />
          <JobPickUpdate pickupDate={get(jobDetails, 'data.pickup_date')} />
          <JobPickupAddress
            pickupAddress={get(jobDetails, 'data.pick_up_address')}
            label={'Pickp address'}
          />
          {get(jobDetails, 'data.drop_off_address') && (
            <JobPickupAddress
              pickupAddress={get(jobDetails, 'data.drop_off_address')}
              label={'Drop off address (optional)'}
            />
          )}
          {get(jobDetails, 'data.additional_info') && (
            <JobComment comments={get(jobDetails, 'data.additional_info')} />
          )}
        </ScrollView>
      </View>
      {get(user, 'role.value') === 3 ? (
        <View className="basis-1/12 flex-row justify-between space-x-2 items-center px-4 border-t border-t-selectedprimary ">
          <View className="flex-1 w-full">
            <ButtonPrimary
              title="Back"
              type="secondary"
              onClick={() => {
                navigation.navigate(HOME_SCREEN);
              }}
            />
          </View>

          {get(jobDetails, 'data.action.can_accept') && (
            <View className="flex-1">
              <ButtonPrimary
                icon="check"
                title={'Accept'}
                type="primary"
                onClick={() =>
                  toggleConfirmationModal(
                    'Are you sure you want to accept ?',
                    onAcceptJob,
                  )
                }
              />
            </View>
          )}
          {get(jobDetails, 'data.action.can_decline') && (
            <View className="flex-1">
              <ButtonPrimary
                icon="do-not-disturb-alt"
                libraryName="material"
                title={'Reject'}
                type="secondary"
                onClick={() =>
                  toggleConfirmationModal(
                    'Are you sure you want to reject ?',
                    onRejectJob,
                  )
                }
              />
            </View>
          )}
        </View>
      ) : (
        <View className="basis-1/12 justify-center px-4 border-t border-t-selectedprimary ">
          <ButtonPrimary
            title="Close"
            type="secondary"
            onClick={() => {
              navigation.navigate(HOME_SCREEN);
            }}
          />
        </View>
      )}
      {get(jobAction, 'visible') && (
        <Overlay
          visible={get(jobAction, 'visible')}
          toggle={() => toggleActionModal(false)}>
          <View className="justify-center items-center p-5 space-y-3">
            <SuccessIcon />
            <Text className="text-xl text-textprimary">
              {get(jobAction, 'heading')}
            </Text>
            <Text className="text-center">{get(jobAction, 'subHeading')}</Text>
            <View className="flex-1 w-full pt-5">
              <ButtonPrimary
                title={get(jobAction, 'buttonText')}
                type="primary"
                onClick={get(jobAction, 'onSuccess')}
              />
            </View>
          </View>
        </Overlay>
      )}
      {get(confirmationModal, 'visible') && (
        <ConfirmationModal
          cancelHanlder={toggleConfirmationModal}
          closeHandler={toggleConfirmationModal}
          isVisible={confirmationModal}
          onPressOk={get(confirmationModal, 'onOk')}
          footerShow
          >
          <Text>{get(confirmationModal, 'message')}</Text>
        </ConfirmationModal>
      )}
    </View>
  );
};

export default JobDetailsScreen;
