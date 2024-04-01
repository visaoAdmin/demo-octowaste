import {useState, useEffect} from 'react';
import {useDispatch} from 'react-redux';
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

import {getJobsDetails} from '../../redux/actions/jobAction';

import BackIcon from '../../../assets/common/backArrow.svg';

const JobDetailsScreen = ({route}) => {
  const {navigation, jobId} = route.params;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [jobDetails, setJobDetails] = useState({
    data: {},
    items: [],
  });

  const fetchJobDetails = () => {
    setLoading(true);
    dispatch(getJobsDetails(jobId))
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
        onPress={() => navigation.navigate(HOME_SCREEN)}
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
          {get(jobDetails, 'drop_off_address') && (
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

      <View className="basis-1/12 justify-center px-4 border-t border-t-selectedprimary ">
        <ButtonPrimary title="Close" type="secondary" onClick={() => {}} />
      </View>
    </View>
  );
};

export default JobDetailsScreen;
