import {View, Text} from 'react-native';
import get from 'lodash/get';
import moment from 'moment';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';

import Loader from '../../../common/Loader';
import {showMessage} from '../../../utilities/helpers';
import JobEntitySection from '../../job/jobEntitySection';
import {JobPickUpForm} from '../../job/jobPickupdate';
import {updateJob} from '../../../redux/actions/jobAction';
import {PICKUP_DATE_UPDATE_SUCCESS} from '../../../constants/messages';

const JobPickUpdate = ({pickupDate, refresh, job}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const toggleModal = () => {
    setVisible(!visible);
  };
  const time = moment(pickupDate).format('hh:mm A');
  const date = moment(pickupDate).format('DD-MMM-YYYY');

  const onSaveDateTime = obj => {
    setLoading(true);
    dispatch(
      updateJob(get(job, 'id'), {
        pickup_date: `${get(obj, 'date.value')} ${get(obj, 'time.value')}`,
      }),
    )
      .then(() => {
        setLoading(false);
        toggleModal();
        refresh();
        showMessage(PICKUP_DATE_UPDATE_SUCCESS);
      })
      .catch(() => {
        setLoading(false);
      });
  };
  return (
    <>
      <Loader loading={loading} />
      <JobEntitySection
        label="Pick-up date & time"
        isIcon={get(job, 'action.can_edit_job')}
        icon={
          <Icon name="mode-edit" size={24} onPress={() => toggleModal(true)} />
        }>
        <View>
          <View className="p-4">
            <Text className="text-sm text-tertiaryLight">{date}</Text>
          </View>
          <View className="border  border-selectedprimary" />
          <View className="p-4">
            <Text className="text-sm text-tertiaryLight">{time}</Text>
          </View>
        </View>
      </JobEntitySection>
      {visible && (
        <JobPickUpForm
          job={{
            date: {
              value: moment(pickupDate).format('YYYY-MM-DD'),
            },
            time: {
              value: moment(pickupDate).format('HH:mm'),
            },
          }}
          visible={visible}
          toggleModal={toggleModal}
          onSubmitValue={val => {
            onSaveDateTime(val);
          }}
        />
      )}
    </>
  );
};

export default JobPickUpdate;
